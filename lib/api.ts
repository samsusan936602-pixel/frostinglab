// API stubs — replace with real backend endpoints after deployment

export async function authLogin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/auth/login
  return { success: false, error: "Account sign-in is currently unavailable. Please try again later." };
}

export async function authRegister(name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/auth/register
  return { success: false, error: "Account registration is currently unavailable. Please try again later." };
}

export async function createCheckoutSession(cart: unknown): Promise<{ success: boolean; orderId?: string; error?: string }> {
  // TODO: Replace with POST /api/checkout
  return { success: false, error: "Online checkout is currently unavailable. Your cart has been saved. Please try again later." };
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/newsletter/subscribe
  return { success: false, error: "Newsletter signup is currently unavailable. Please try again later." };
}

export async function contactSupport(name: string, email: string, message: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/contact
  return { success: false, error: "Online messages are currently unavailable. Please write to our company address for correspondence." };
}
