'use strict';

/**
 * sub-training service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::sub-training.sub-training');
