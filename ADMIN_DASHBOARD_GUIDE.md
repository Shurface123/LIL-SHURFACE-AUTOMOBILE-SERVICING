# Admin Dashboard Guide for Lil Shurface Automobile Servicing

## Accessing the Admin Dashboard

### URL
```
http://localhost:3000/admin/login
```

### Demo Credentials (for development)
- **Email**: admin@lilshurface.com
- **Password**: admin123

---

## Dashboard Features

### 1. Dashboard Overview
Shows:
- Total bookings count
- Pending bookings count
- New messages count
- Recent activities

### 2. Bookings Management

#### View All Bookings
- See all customer service appointments
- Filter by status: Pending, Confirmed, Completed, Cancelled
- Filter by location: Tema Community 9 or East Legon Hills
- Sort by date

#### Update Booking Status
1. Click on any booking
2. Change status dropdown
3. Click **"Update Status"**
4. Booking is immediately updated

#### Booking Information Displayed
- Customer name and contact
- Vehicle details (make, model, year)
- Service requested
- Issue description
- Preferred date and time
- Location
- Submission date

#### Export Bookings
- Click **"Export to CSV"** button
- Downloads all bookings as Excel-compatible file
- Use for record-keeping or analysis

### 3. Messages Management

#### View Contact Inquiries
- See all contact form submissions
- Filter by status: New, Read, Resolved

#### Mark as Read/Resolved
1. Click on any message
2. Update status
3. Message automatically updated

#### Message Information
- Customer name and email
- Phone number
- Vehicle brand (if provided)
- Message content
- Submission date

#### Respond to Inquiry
- Click **"Reply"** button
- Compose email response
- Automatically sends to customer

### 4. Services Management

#### View All Services
- See all available services
- Organized by category:
  - Hybrid Cars & Battery Services
  - Diesel Electronic Vehicles
  - ECM & Control Board Repairs
  - Brand-Specific Servicing
  - AC Installation & Services
  - Car Programming & Diagnostics
  - ABS Testing & Calibration

#### Add New Service
1. Click **"Add Service"** button
2. Fill in:
   - Service title
   - Description
   - Category
   - Price range
   - Duration estimate
3. Click **"Save"**

#### Edit Service
1. Click on service name
2. Modify details
3. Click **"Update"**

#### Delete Service
1. Click on service
2. Click **"Delete"** button
3. Confirm deletion

### 5. Gallery Management

#### Upload Images
1. Click **"Upload Image"** button
2. Choose image file
3. Add title and description
4. Select category:
   - Workshop
   - Services
   - Before/After
   - Team
   - Vehicles
5. Click **"Upload"**

#### Organize Gallery
- Images automatically organized by category
- Drag to reorder within category
- Add captions and descriptions

#### Delete Image
1. Click image
2. Click **"Delete"** button
3. Confirm deletion

### 6. Business Info Management

#### Update Contact Information
1. Click **"Business Info"** in sidebar
2. Update:
   - Phone numbers (0257669095, 0502371207)
   - Email address
   - Business name
3. Click **"Save"**

#### Update Locations
1. Add/edit address for:
   - Tema Community 9
   - East Legon Hills
2. Update operating hours (24-Hour Service)
3. Update location coordinates for maps

#### Update Team Information
- Add team member photos
- Add bios and specializations
- Mark as featured/hidden

---

## Common Admin Tasks

### Task 1: Process a New Booking

**Steps:**
1. Go to **Bookings** tab
2. Filter by status **"Pending"**
3. Click on the booking
4. Review customer details and service requested
5. **Call customer** to confirm: 0257669095 or 0502371207
6. Update status to **"Confirmed"**
7. Set work date/time
8. Click **"Save"**

**Result:** Customer receives confirmation email

---

### Task 2: Respond to a Contact Inquiry

**Steps:**
1. Go to **Messages** tab
2. Filter by status **"New"**
3. Click on message
4. Read inquiry
5. Click **"Reply"**
6. Type response email
7. Click **"Send"**
8. Status automatically changes to **"Resolved"**

**Result:** Customer receives response within minutes

---

### Task 3: Add a New Service

**Steps:**
1. Go to **Services** tab
2. Click **"Add Service"**
3. Fill in:
   - Title: "Diesel Engine Tune-Up"
   - Description: "Complete diesel engine optimization and performance enhancement"
   - Category: "Diesel Electronic Vehicles"
   - Price: "GHS 400-600"
   - Duration: "2 hours"
4. Click **"Save"**

**Result:** Service appears on website immediately

---

### Task 4: Update Workshop Photos

**Steps:**
1. Go to **Gallery** tab
2. Click **"Upload Image"**
3. Select image file
4. Add title: "Workshop - Main Bay"
5. Description: "Our main service bay with diagnostic equipment"
6. Category: "Workshop"
7. Click **"Upload"**

**Result:** Photo appears on Gallery page and homepage

---

### Task 5: Track Monthly Statistics

**Steps:**
1. Go to **Analytics** tab (if available)
2. View:
   - Total bookings this month
   - Revenue estimate
   - Most popular services
   - Customer satisfaction rating
   - Average response time

---

## Admin Dashboard Statistics

### Bookings Analysis
- **Total bookings**: All-time total
- **Pending**: Awaiting confirmation
- **Confirmed**: Scheduled for service
- **Completed**: Finished services
- **Cancelled**: Cancelled appointments

### Performance Metrics
- Average booking per day
- Most requested service
- Most popular location
- Peak booking times
- Customer response rate

---

## Keyboard Shortcuts (if enabled)

| Shortcut | Action |
|----------|--------|
| `Ctrl + K` or `Cmd + K` | Search across all data |
| `Ctrl + L` or `Cmd + L` | Logout |
| `Ctrl + N` or `Cmd + N` | New booking entry |
| `?` | Show help menu |

---

## Data Export & Reports

### Export Options
1. **Export to CSV**
   - All bookings for Excel/Google Sheets
   - All messages for email lists

2. **Generate PDF Report**
   - Monthly summary
   - Service breakdown
   - Revenue report
   - Customer acquisition

3. **Email Summary**
   - Daily report to your email
   - Weekly analytics
   - New bookings alert

---

## Security Features

### Your Admin Account
- Secure login required
- Session timeout after 30 minutes of inactivity
- Password reset option
- Two-factor authentication (recommended)

### Data Protection
- All data encrypted in transit (HTTPS)
- Row-Level Security policies enforce permissions
- Audit logs track all admin actions
- Automatic backups daily

---

## Troubleshooting

### Issue: Can't login
**Solution:**
- Check email is correct: admin@lilshurface.com
- Reset password: Click "Forgot Password" link
- Contact Supabase support if account locked

### Issue: Data not showing
**Solution:**
- Refresh page (F5)
- Clear browser cache
- Check database connection in Supabase dashboard
- Verify bookings are actually in database

### Issue: Can't upload image
**Solution:**
- File size must be under 5MB
- Supported formats: JPG, PNG, WebP, GIF
- Check internet connection
- Try clearing browser cache

### Issue: Updates not saving
**Solution:**
- Check internet connection
- Verify Supabase project is active (no billing issues)
- Try again after page refresh
- Check browser console for errors (F12)

---

## Maintenance Tasks

### Daily
- Check pending bookings
- Respond to new messages
- Confirm scheduled appointments

### Weekly
- Review booking trends
- Update services if needed
- Add new gallery photos

### Monthly
- Export and archive data
- Review customer feedback
- Generate revenue reports
- Plan marketing activities

---

## Best Practices

✅ **DO:**
- Check dashboard daily for new bookings
- Respond to inquiries within 24 hours
- Keep service descriptions updated
- Regularly add new gallery photos
- Monitor customer feedback

❌ **DON'T:**
- Share login credentials
- Delete important data without backup
- Leave sensitive data visible on screen
- Ignore pending bookings
- Use weak passwords

---

## Support

For issues or questions:
1. Check this guide
2. Review Supabase dashboard
3. Check application logs (F12 → Console)
4. Contact system administrator

---

**Your Lil Shurface Automobile Servicing admin dashboard is ready to use!**
