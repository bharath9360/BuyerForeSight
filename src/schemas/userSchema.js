const { z } = require('zod');

const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    role: z.enum(['Admin', 'User', 'Moderator']).optional(),
  }),
});

const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').optional(),
    email: z.string().email('Invalid email address').optional(),
    role: z.enum(['Admin', 'User', 'Moderator']).optional(),
  }),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
};
