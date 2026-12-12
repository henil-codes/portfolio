---
title: "Travel Bookings"
pitch: "A full-stack bus booking platform I built and run on my own: real-time seats, payments and refunds."
kind: featured
order: 1
tech:
  [
    "TypeScript",
    "Fastify",
    "PostgreSQL",
    "Drizzle",
    "Redis",
    "Socket.IO",
    "React 19",
    "TanStack Query",
    "Docker",
    "Terraform",
  ]
highlights:
  - "No double-booking: seat locks with SELECT … FOR UPDATE, a version column, 10-minute holds and a background sweeper."
  - "Full Razorpay payment lifecycle: HMAC-verified orders, webhook-driven refunds, append-only audit log and a transactional outbox."
  - "Real-time seat availability over Socket.IO + Redis; three roles with JWT httpOnly cookies, Google OAuth and guest checkout."
live: "https://bus.henilkumar.com"
liveLabel: "Live site"
repo: "https://github.com/henil-codes/travel-bookings"
note: "Free-tier API: the first load may take a few seconds to wake up."
---
