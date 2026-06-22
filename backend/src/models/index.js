import User from './User.js';
import Store from './Store.js';
import Rating from './Rating.js';

User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Store.hasMany(Rating, { foreignKey: 'storeId', as: 'ratings' });
Rating.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });

Store.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });
User.hasMany(Store, { foreignKey: 'ownerId', as: 'ownedStores' });

export { User, Store, Rating };
