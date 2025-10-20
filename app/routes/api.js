import  Router  from "express";
import CustomerController from "../controllers/customerController.js";
import ProductController from "../controllers/productController.js";

const router = Router()

router.get('/customers', CustomerController.index)
router.post('/customers', CustomerController.store)
router.put('/customers', CustomerController.update)
router.delete('/customers', CustomerController.destroy)

router.get('/products', ProductController.index)
router.post('/products', ProductController.store)
router.put('/products', ProductController.update)
router.delete('/products', ProductController.destroy)

export default router; 