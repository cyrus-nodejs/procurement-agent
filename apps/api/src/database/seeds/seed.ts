import { NestFactory } from '@nestjs/core';

import { AppModule } from '../../app.module';

import { getModelToken } from '@nestjs/mongoose';

import { usersSeed } from './users.seed';
import { suppliersSeed } from './suppliers.seed';
import { productsSeed } from './products.seed';
import { forecastsSeed } from './forecasts.seed';
import { procurementTasksSeed } from './procurement-tasks.seed';
import { reportsSeed } from './reports.seed';
import { risksSeed } from './risks.seed';
import { agentActionsSeed } from './agent-actions.seed';

async function bootstrap() {
  const app =
    await NestFactory.createApplicationContext(
      AppModule,
    );

  const UserModel =
    app.get(getModelToken('User'));

  const SupplierModel =
    app.get(getModelToken('Supplier'));

  const ProductModel =
    app.get(getModelToken('Product'));

  const ForecastModel =
    app.get(getModelToken('Forecast'));

  const ProcurementModel =
    app.get(
      getModelToken(
        'ProcurementTask',
      ),
    );

  const ReportModel =
    app.get(getModelToken('Report'));

  const RiskModel =
    app.get(getModelToken('Risk'));

  const AgentActionModel =
    app.get(
      getModelToken(
        'AgentAction',
      ),
    );

  await UserModel.deleteMany({});
  await SupplierModel.deleteMany({});
  await ProductModel.deleteMany({});
  await ForecastModel.deleteMany({});
  await ProcurementModel.deleteMany({});
  await ReportModel.deleteMany({});
  await RiskModel.deleteMany({});
  await AgentActionModel.deleteMany({});

  await UserModel.insertMany(
    usersSeed,
  );

  await SupplierModel.insertMany(
    suppliersSeed,
  );

  await ProductModel.insertMany(
    productsSeed,
  );

  await ForecastModel.insertMany(
    forecastsSeed,
  );

  await ProcurementModel.insertMany(
    procurementTasksSeed,
  );

  await ReportModel.insertMany(
    reportsSeed,
  );

  await RiskModel.insertMany(
    risksSeed,
  );

  await AgentActionModel.insertMany(
    agentActionsSeed,
  );

  console.log(
    'Database seeded successfully',
  );

  await app.close();
}

bootstrap();