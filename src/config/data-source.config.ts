import 'dotenv/config';
import * as joi from 'joi';

export interface DataSourceConfig {
  DATASOURCE_TYPE: 'mysql' | 'postgres' | 'mariadb' | 'sqlite' | 'mssql';
  DATASOURCE_HOST: string;
  DATASOURCE_PORT: number;
  DATASOURCE_USERNAME: string;
  DATASOURCE_PASSWORD: string;
  DATASOURCE_DATABASE: string;
  DATASOURCE_SYNCHRONIZE: boolean;
}

const validationSchemaDataSource = joi
  .object({
    DATASOURCE_TYPE: joi
      .string()
      .valid('mysql', 'postgres', 'mariadb', 'sqlite', 'mssql')
      .required(),
    DATASOURCE_HOST: joi.string().hostname().required(),
    DATASOURCE_PORT: joi.number().port().required(),
    DATASOURCE_USERNAME: joi.string().required(),
    DATASOURCE_PASSWORD: joi.string().required(),
    DATASOURCE_DATABASE: joi.string().required(),
    DATASOURCE_SYNCHRONIZE: joi.boolean().required(),
  })
  .unknown(true);

const { error, value } = validationSchemaDataSource.validate(process.env);

if (error) {
  throw new Error(`Config validation datasource error: ${error.message}`);
}

const envVarsDataSourceConfig: DataSourceConfig = value;

export const dataSourceConfig = {
  type: envVarsDataSourceConfig.DATASOURCE_TYPE as
    | 'mysql'
    | 'postgres'
    | 'mariadb'
    | 'sqlite'
    | 'mssql',

  host: envVarsDataSourceConfig.DATASOURCE_HOST,
  port: envVarsDataSourceConfig.DATASOURCE_PORT,
  username: envVarsDataSourceConfig.DATASOURCE_USERNAME,
  password: envVarsDataSourceConfig.DATASOURCE_PASSWORD,
  database: envVarsDataSourceConfig.DATASOURCE_DATABASE,
  synchronize: envVarsDataSourceConfig.DATASOURCE_SYNCHRONIZE,
};
