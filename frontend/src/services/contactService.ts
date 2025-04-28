interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function submitContactForm(data: ContactFormData): Promise<void> {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Error al enviar el formulario de contacto')
  }
} 