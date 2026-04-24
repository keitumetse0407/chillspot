# Car Wash & Fresh Food Business Website - Specification

## 1. Business Overview

**Business Name:** Sparkle Car Wash & Grill (placeholder - user to confirm)
**Location:** South Africa
**Services:**
1. **Car Wash** - Main service (exterior wash, interior clean, full detail)
2. **Grilled Chicken** - Rotisserie/flame-grilled
3. **Russians** - Savory pastries (samosa-like)
4. **Fish** - Fresh grilled/fried fish
5. **Fruits & Veggies** - Fresh produce for sale

---

## 2. Site Structure

```
/                     → Landing page (hero + services)
/services             → All services listing
/booking              → Car wash booking (Calendly embed)
/menu                 → Food menu & pricing
/contact              → Contact form for orders
```

---

## 3. UI/UX Specification

### Color Palette
- **Primary:** `#0EA5E9` (Sky blue - clean/water theme)
- **Secondary:** `#F97316` (Orange - warmth/food/grill)
- **Dark:** `#0F172A` (Slate 900)
- **Light:** `#F8FAFC` (Slate 50)
- **Accent:** `#22C55E` (Green - fresh produce)

### Typography
- **Headings:** Bold, clean sans-serif
- **Body:** Readable, 16px minimum

### Layout
- **Mobile-first responsive**
- **Max-width:** 1280px container
- **Sections:** Hero → Services Grid → Food Menu → Booking CTA → Footer

### Components
1. **Navigation** - Sticky header with logo + nav links
2. **Hero Section** - Bold headline, subtext, dual CTA
3. **Service Cards** - Icon + title + description + price range
4. **Food Menu** - Categorized (Chicken | Russians | Fish | Produce)
5. **Booking Widget** - Calendly embed placeholder
6. **Contact Form** - Name, phone, service, message
7. **Footer** - Address, hours, contact info, social links

---

## 4. Functionality

### Car Wash Booking
- Calendly embed for scheduling
- Service options: Express Wash, Full Wash, Interior Detail, Premium Detail

### Food Orders
- Contact form for pre-orders
- WhatsApp link for quick orders

### Contact
- Form with validation
- Phone number display
- Operating hours

---

## 5. Acceptance Criteria

- [ ] Landing page loads with hero and all services visible
- [ ] Service cards display all 5 services with descriptions
- [ ] Car wash booking section has Calendly integration placeholder
- [ ] Contact form validates required fields
- [ ] Fully responsive (mobile, tablet, desktop)
- [ ] Fast loading (Next.js static optimization)
- [ ] SEO meta tags configured

---

## 6. Technical Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form + Zod
- **Deployment:** Vercel (free)
- **Booking:** Calendly embed (free tier)

---

## 7. Visual Direction

**Vibe:** Clean + Fresh + Tasty
- Car wash section: Clean, blue, water droplets imagery
- Food section: Warm, orange, appetizing imagery
- Overall: Professional South African local business

---

Created: 2026-04-24