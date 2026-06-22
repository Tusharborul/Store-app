import { Op, fn, col } from 'sequelize';
import { Store, User, Rating } from '../models/index.js';
import { AppError } from '../utils/asyncHandler.js';

function buildStoreWhere(filters) {
  const where = {};

  if (filters.name) {
    where.name = { [Op.like]: `%${filters.name}%` };
  }
  if (filters.address) {
    where.address = { [Op.like]: `%${filters.address}%` };
  }

  return where;
}

async function attachRatings(stores, userId) {
  if (!stores.length) return stores;

  const storeIds = stores.map((s) => s.id);

  const avgRows = await Rating.findAll({
    where: { storeId: storeIds },
    attributes: [
      'storeId',
      [fn('AVG', col('rating_value')), 'avg'],
      [fn('COUNT', col('id')), 'count'],
    ],
    group: ['storeId'],
    raw: true,
  });

  const avgMap = Object.fromEntries(
    avgRows.map((r) => {
      const sid = r.storeId ?? r.store_id;
      return [sid, { avg: r.avg, count: r.count }];
    })
  );

  let myMap = {};
  if (userId) {
    const mine = await Rating.findAll({
      where: { userId, storeId: storeIds },
      attributes: ['storeId', 'ratingValue', 'id'],
    });
    myMap = Object.fromEntries(mine.map((r) => [r.storeId, r]));
  }

  return stores.map((store) => {
    const plain = store.get ? store.get({ plain: true }) : store;
    const stats = avgMap[plain.id];
    plain.averageRating = stats?.avg ? parseFloat(stats.avg).toFixed(1) : '0.0';
    plain.ratingCount = stats?.count ? parseInt(stats.count, 10) : 0;
    plain.myRating = myMap[plain.id]?.ratingValue ?? null;
    plain.myRatingId = myMap[plain.id]?.id ?? null;
    return plain;
  });
}

export async function createStore(data) {
  const owner = await User.findByPk(data.ownerId);
  if (!owner || owner.role !== 'store_owner') {
    throw new AppError('Selected owner must be a store owner account', 400);
  }

  return Store.create({
    name: data.name,
    email: data.email,
    address: data.address,
    ownerId: data.ownerId,
  });
}

export async function getStoresList(filters = {}, userId = null) {
  const where = buildStoreWhere(filters);
  const page = parseInt(filters.page, 10) || 1;
  const limit = parseInt(filters.limit, 10) || 10;
  const offset = (page - 1) * limit;

  const sortField = filters.sortBy === 'address' ? 'address' : 'name';
  const sortDir = filters.sortDir === 'desc' ? 'DESC' : 'ASC';

  const { rows, count } = await Store.findAndCountAll({
    where,
    include: [
      {
        model: User,
        as: 'owner',
        attributes: ['id', 'name', 'email'],
      },
    ],
    order: [[sortField, sortDir]],
    limit,
    offset,
    distinct: true,
  });

  const stores = await attachRatings(rows, userId);

  return {
    stores,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };
}

export async function getStoreById(storeId, userId = null) {
  const store = await Store.findByPk(storeId, {
    include: [
      { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
    ],
  });

  if (!store) {
    throw new AppError('Store not found', 404);
  }

  const [enriched] = await attachRatings([store], userId);
  return enriched;
}

export async function getOwnerDashboard(ownerId) {
  const store = await Store.findOne({
    where: { ownerId },
    attributes: ['id', 'name', 'email', 'address'],
  });

  if (!store) {
    throw new AppError('No store assigned to this owner', 404);
  }

  const avgResult = await Rating.findOne({
    where: { storeId: store.id },
    attributes: [[fn('AVG', col('rating_value')), 'avgRating']],
    raw: true,
  });

  const ratings = await Rating.findAll({
    where: { storeId: store.id },
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'],
      },
    ],
    order: [['updatedAt', 'DESC']],
  });

  return {
    store,
    averageRating: avgResult?.avgRating
      ? parseFloat(avgResult.avgRating).toFixed(1)
      : '0.0',
    ratings: ratings.map((r) => ({
      id: r.id,
      ratingValue: r.ratingValue,
      user: r.user,
      updatedAt: r.updatedAt,
    })),
  };
}
