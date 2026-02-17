# PayRescue Landing Page Implementation Plan

## Goal Description
Create a high-conversion, aesthetically premium landing page for **PayRescue**, a SaaS solution for recovering failed payments. The page will be built using Next.js 14, Tailwind CSS, and ShadCN UI, strictly following the "Landing Page Guide V2" skill. The primary objective is to validate market interest via a Web3Forms waitlist.

## User Review Required
- **Brand Name**: Utilizing **PayRescue** (matches repo name) as the primary brand.
- **Aesthetic**: "Empathetic Finance" - predominately Deep Navy (Trust) and Mint Green (Recovery), avoiding generic SaaS blues.
- **Copy**: Validated against the Lean Startup document.

## Brand Identity & Design System
-   **Philosophy**: "Recuperación Empática y Sin Fricción".
-   **Visual Style**: Clean, modern, "Micro-SaaS" aesthetic. Not corporate/stiff, but not playful/childish.
-   **Typography**:
    -   **Display**: `Outfit` or `Space Grotesk` (Modern, distinct).
    -   **Body**: `DM Sans` (High readability).
-   **Color Palette**:
    -   `primary`: Deep Navy Blue (`#0F172A`)
    -   `accent`: Mint Green (`#10B981`) or Soft Coral for urgent alerts.
    -   `background`: Light gray/white with subtle mesh gradients (`#F8FAFC`).

## Proposed Changes (The 11 Elements)

### 1. [NEW] Header
-   **Logo**: PayRescue (Text + Icon).
-   **Nav**: "Beneficios", "Cómo funciona", "Precios".
-   **CTA**: "Unirse a la Waitlist" (Variant: Outline).

### 2. [NEW] Hero Section
-   **Headline**: "Recupera tus ingresos recurrentes sin parecer un cobrador de deudas."
-   **Subtitle**: "La herramienta de dunning empática para Micro-SaaS y Creadores. Recupera hasta el 47.6% de los pagos fallidos sin fricción y sin código."
-   **Primary CTA**: "Recuperar Ingresos Ahora" -> Scrolls to Waitlist.
-   **Social Proof**: "Evita perder el 9% de tu MRR mensual."

### 3. [NEW] Media Section
-   **Visual**: A high-quality mock of the "Hosted Page" showing the "No Login Needed" interface.
-   **Caption**: "Tus clientes actualizan su tarjeta en 1 clic. Sin passwords. Sin fricción."

### 4. [NEW] Social Proof
-   **Stats**:
    -   "$118B Perdidos anualmente en pagos fallidos".
    -   "47.6% Tasa de recuperación promedio".
    -   "100% Marca Blanca".

### 5. [NEW] Benefits
-   **Benefit 1**: "Enlaces Mágicos sin Login" (Cero fricción).
-   **Benefit 2**: "Marca Blanca Total" (Tu marca, no la nuestra).
-   **Benefit 3**: "Inteligencia Empática" (Trato diferenciado por código de error).

### 6. [NEW] Problem/Solution
-   **Problem**: "Stripe Smart Retries optimiza *cuándo* cobrar, pero no *cómo* pedirlo."
-   **Solution**: "PayRescue humaniza la comunicación cuando el algoritmo falla."

### 7. [NEW] Testimonials (Mock)
-   "Ideal para mi comunidad en Ghost. Recuperé 5 suscriptores el primer mes." - Creator Persona.

### 8. [NEW] FAQ
-   "¿Funciona con Stripe?" -> "Sí, integración nativa en 1 clic."
-   "¿Es seguro?" -> "Usamos Stripe Elements, no tocamos los números de tarjeta."

### 9. [NEW] ROI Calculator
-   Simple inputs: MRR actual.
-   Output: "Podrías estar perdiendo $X al mes. PayRescue te costaría solo $29."

### 10. [NEW] Waitlist (Final CTA)
-   **Headline**: "Deja de perder dinero hoy."
-   **Form**: Email capture utilizing **Web3Forms**.

### 11. [NEW] Footer
-   Links to Privacy, Terms, Twitter.

## Verification Plan

### Automated
-   `npm run build` passes.
-   Linting checks pass.

### Manual
-   **Design Check**: Verify the "Premium" feel. No generic vibes.
-   **Mobile Check**: Verify responsive layout on all sections.
-   **Functionality**: Test Web3Forms submission involves a real POST request.
