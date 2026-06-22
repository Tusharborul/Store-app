import { Op, fn, col } from 'sequelize';
import { User, Store, Rating } from '../models/index.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { signToken } from '../utils/jwt.js';
import { AppError } from '../utils/asyncHandler.js';

function sanitizeUser(user) {
  const plain = user.get ? user.get({ plain: true }) : user;
  delete plain.password;
  return plain;
}

export async function registerUser(data) {
  const existing = await User.findOne({ where: { email: data.email } });
  if (existing) {
    throw new AppError('Email is already registered', 409);
  }

  const hashed = await hashPassword(data.password);
  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashed,
    address: data.address,
    role: 'user',
  });

  const token = signToken({ id: user.id, role: user.role });
  return { user: sanitizeUser(user), token };
}

export async function loginUser(email, password) {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const match = await comparePassword(password, user.password);
  if (!match) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken({ id: user.id, role: user.role });
  return { user: sanitizeUser(user), token };
}

export async function changeUserPassword(userId, currentPassword, newPassword) {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const match = await comparePassword(currentPassword, user.password);
  if (!match) {
    throw new AppError('Current password is incorrect', 400);
  }

  user.password = await hashPassword(newPassword);
  await user.save();
}

export async function getDashboardStats() {
  const [users, stores, ratings] = await Promise.all([
    User.count(),
    Store.count(),
    Rating.count(),
  ]);

  return { users, stores, ratings };
}

export async function adminCreateUser(data) {
  const existing = await User.findOne({ where: { email: data.email } });
  if (existing) {
    throw new AppError('Email already in use', 409);
  }

  const hashed = await hashPassword(data.password);
  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashed,
    address: data.address,
    role: data.role,
  });

  return sanitizeUser(user);
}

export async function getUsersList(filters = {}) {
  const where = {};

  if (filters.name) {
    where.name = { [Op.like]: `%${filters.name}%` };
  }
  if (filters.email) {
    where.email = { [Op.like]: `%${filters.email}%` };
  }
  if (filters.address) {
    where.address = { [Op.like]: `%${filters.address}%` };
  }
  if (filters.role) {
    where.role = filters.role;
  }

  const page = parseInt(filters.page, 10) || 1;
  const limit = parseInt(filters.limit, 10) || 10;
  const offset = (page - 1) * limit;

  const { rows, count } = await User.findAndCountAll({
    where,
    attributes: ['id', 'name', 'email', 'address', 'role', 'createdAt'],
    order: [['name', 'ASC']],
    limit,
    offset,
  });

  return {
    users: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };
}

export async function getUserDetail(userId) {
  const user = await User.findByPk(userId, {
    attributes: ['id', 'name', 'email', 'address', 'role', 'createdAt'],
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  const result = { user };

  if (user.role === 'store_owner') {
    const store = await Store.findOne({
      where: { ownerId: user.id },
      attributes: ['id', 'name', 'email', 'address'],
    });

    if (store) {
      const avg = await Rating.findOne({
        where: { storeId: store.id },
        attributes: [[fn('AVG', col('rating_value')), 'avgRating']],
        raw: true,
      });

      result.store = store;
      result.averageRating = avg?.avgRating ? parseFloat(avg.avgRating).toFixed(1) : null;
    }
  }

  return result;
}

export async function getProfile(userId) {
  const user = await User.findByPk(userId, {
    attributes: ['id', 'name', 'email', 'address', 'role', 'createdAt'],
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
}

export async function getStoreOwners() {
  return User.findAll({
    where: { role: 'store_owner' },
    attributes: ['id', 'name', 'email'],
    order: [['name', 'ASC']],
  });
}
