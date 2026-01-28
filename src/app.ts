import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import subscriptionRoutes from './routes/subscription.routes';

const app: Application = express();

app.use(express.json());      
app.use(cors());               
app.use(helmet());            
app.use(morgan('dev'));
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/subscription', subscriptionRoutes);

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'TenantHub API is running!',
    timestamp: new Date(),
  });
});

export default app;