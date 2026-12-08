import {z} from 'zod';

const baseCredentials = z.object({
    email: z.string().email(),
    password: z.string().min(8)
});

const registerStudentSchema = baseCredentials.extend({
    role: z.literal('STUDENT'),
    studentId: z.string(),
    name: z.string(),
    program: z.string(),
    node: z.string(),
});

const registerMerchantSchema = baseCredentials.extend({
    role: z.literal('MERCHANT'),
    merchantId: z.string(),
    name: z.string(),
    node: z.string(),
});

export const registerSchema = z.discriminatedUnion('role', [
    registerStudentSchema,
    registerMerchantSchema
])

export const loginSchema = baseCredentials;

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;