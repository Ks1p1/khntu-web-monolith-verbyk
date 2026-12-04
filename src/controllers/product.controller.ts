import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/product.service';

const productService = new ProductService();

export class ProductController {
  static getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const items = productService.getAll();
      res.status(200).json({ status: 'success', data: items });
    } catch (error) {
      next(error);
    }
  }

  static getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const item = productService.getById(id);
      res.status(200).json({ status: 'success', data: item });
    } catch (error) {
      next(error);
    }
  }

  static create(req: Request, res: Response, next: NextFunction) {
    try {
      const { categoryId, title, price } = req.body;
      const item = productService.create({
        categoryId: Number(categoryId),
        title: String(title),
        price: Number(price)
      });
      res.status(201).json({ status: 'success', data: item });
    } catch (error) {
      next(error);
    }
  }
}
