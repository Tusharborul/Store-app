# LocalDukaan

Shop rating app for neighbourhood stores in India. React + Express + MySQL.

Customers rate kirana shops, electronics stores, and medical stores. Store owners see their average rating. Admin manages users and listings.

## Setup

**MySQL**
```sql
CREATE DATABASE store_rating_db;
```

**Backend**
```bash
cd backend
cp .env.example .env   # set DB_PASSWORD
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

- API: http://localhost:5000  
- App: http://localhost:5173  

## Test accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | vikram.sharma@localdukaan.in | Admin@123 |
| Owner (Surat) | rajesh.patel@gmail.com | Owner@123 |
| Owner (Bengaluru) | meena.iyer@yahoo.co.in | Owner@123 |
| Customer | arjun.nair@gmail.com | User@12345 |

## Sample stores (seed data)

- Patel Kirana & General Store — Surat, Gujarat  
- Iyer Electronics & Mobiles — Bengaluru, Karnataka  
- Gupta Medical & Provisions — Jaipur, Rajasthan  

## API

See `backend/api.http` for request examples.
