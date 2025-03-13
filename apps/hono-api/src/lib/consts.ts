/* eslint-disable @typescript-eslint/naming-convention */
export const DISH_TYPES = ['breakfast', 'lunch', 'dinner'] as const;

export const ZOD_ERROR_MESSAGES = {
  REQUIRED: 'Required',
  EXPECTED_NUMBER: 'Expected number, received nan',
  NO_UPDATES: 'No updates provided',
};

export const ZOD_ERROR_CODES = {
  INVALID_UPDATES: 'invalid_updates',
};
