import { Router } from 'express';
import multer from 'multer';
import ProductController from './app/controllers/ProductController.js';
import UserController from './app/controllers/UserController.js';
import SessionController from './app/controllers/SessionController.js';
import multerConfig from './config/multer.cjs';
import authMiddleware from './app/middlewares/auth.js';
import CategoryController from './app/controllers/CategoryController.js';
import adminMiddleware from './app/middlewares/admin.js';
import OrderController from './app/controllers/OrderController.js';

const router = new Router();

const upload = multer(multerConfig);

router.post('/users', UserController.store);
router.post('/sessions', SessionController.store);

router.use(authMiddleware);
router.post(
  '/products',
  adminMiddleware,
  upload.single('file'),
  ProductController.store,
);

router.put(
  '/products/:id',
  adminMiddleware,
  upload.single('file'),
  ProductController.update,
);

router.get('/products', ProductController.index);

router.post(
  '/categories',
  adminMiddleware,
  upload.single('file'),
  CategoryController.store,
);
router.put(
  '/categories/:id',
  adminMiddleware,
  upload.single('file'),
  CategoryController.update,
);
router.get('/categories', CategoryController.index);

router.post('/orders', OrderController.store);
router.get('/orders', OrderController.index);
router.put('/orders/:id', adminMiddleware, OrderController.update);

export default router;
