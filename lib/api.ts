// API stubs — replace with real backend endpoints after deployment

export async function authLogin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/auth/login
  return { success: false, error: "API not configured. Please deploy backend first." };
}

export async function authRegister(name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/auth/register
  return { success: false, error: "API not configured. Please deploy backend first." };
}

export async function createCheckoutSession(cart: unknown): Promise<{ success: boolean; orderId?: string; error?: string }> {
  // TODO: Replace with POST /api/checkout
  const orderId = `FL-${Date.now().toString(36).toUpperCase()}`;
  return { success: true, orderId };
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/newsletter/subscribe
  return { success: true };
}

export async function contactSupport(name: string, email: string, message: string): Promise<{ success: boolean; error?: string }> {
  // TODO: Replace with POST /api/contact
  return { success: true };
}
