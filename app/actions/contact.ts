'use server';

import { z } from 'zod';

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

interface ContactMessageResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

// Mock database
const contactMessagesDb: Array<ContactFormData & { id: string; createdAt: Date }> = [];

/**
 * Submit a contact form message
 */
export async function submitContactMessage(
  formData: unknown
): Promise<ContactMessageResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Validate the form data
  const result = contactSchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = result.data;

  // Save to mock database
  const message = {
    id: `MSG-${Date.now()}`,
    ...data,
    createdAt: new Date(),
  };
  contactMessagesDb.push(message);

  console.log('📬 New contact message received:', message);

  return {
    success: true,
    message: 'Thank you for your message! We will get back to you soon.',
  };
}

/**
 * Subscribe to newsletter
 */
export async function subscribeNewsletter(
  email: string
): Promise<{ success: boolean; message: string }> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Validate email
  const emailSchema = z.string().email();
  const result = emailSchema.safeParse(email);

  if (!result.success) {
    return {
      success: false,
      message: 'Please enter a valid email address',
    };
  }

  console.log('📧 Newsletter subscription:', email);

  return {
    success: true,
    message: 'Successfully subscribed to our newsletter!',
  };
}
