

import { z } from 'zod'

// Contact form schema with comprehensive validation
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters long')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces')
    .trim(),
  
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim(),
  
  number: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number must be less than 15 digits')
    .regex(/^[0-9+\-\s()]+$/, 'Please enter a valid phone number')
    .trim(),
  
  cities: z
    .string()
    .min(1, 'Please select a city')
    .refine((value) => {
      const validCities = [
        'Delhi NCR',
        'Chandigarh',
        'Gurugram',
        'Lucknow',
        'Jaipur',
        'Surat',
        'Ahemdabad',
        'Mumbai',
        'Goa',
        'Other'
      ]
      return validCities.includes(value)
    }, 'Please select a valid city'),
  
  interest: z
    .string()
    .min(1, 'Please select an interest')
    .refine((value) => {
      const validInterests = [
        'design & branding',
        'Ecommerce',
        'Specialist'
      ]
      return validInterests.includes(value)
    }, 'Please select a valid interest'),
  
  message: z
    .string()
    .min(5, 'Message must be at least 10 characters long')
    .max(1000, 'Message must be less than 1000 characters')
    .trim()
})

// Type inference from schema
export type ContactFormData = z.infer<typeof contactFormSchema>

// Validation error type
export type ContactFormErrors = {
  [K in keyof ContactFormData]?: string
}

// Helper function to validate form data
export const validateContactForm = (data: unknown): { success: true; data: ContactFormData } | { success: false; errors: ContactFormErrors } => {
  try {
    const validatedData = contactFormSchema.parse(data)
    return { success: true, data: validatedData }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: ContactFormErrors = {}
      error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ContactFormData
        errors[field] = issue.message
      })
      return { success: false, errors }
    }
    return { success: false, errors: { message: 'Validation failed' } }
  }
}

// Helper function to get field error
export const getFieldError = (errors: ContactFormErrors, field: keyof ContactFormData): string | undefined => {
  return errors[field]
}

// Default form data
export const defaultContactFormData: ContactFormData = {
  name: '',
  email: '',
  number: '',
  cities: 'Delhi NCR',
  interest: 'design & branding',
  message: ''
} 
