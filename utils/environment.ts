export const environments: Record<string, string> = {
  staging: 'https://www.saucedemo.com',
  prod: 'https://www.saucedemo.com',
};

const nodeEnv = process.env.ENV || 'staging';

export const env = {
  baseUrl: environments[nodeEnv] || environments.staging,
};
