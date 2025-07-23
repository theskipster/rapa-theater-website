# 🎭 RAPA Event Details Implementation - READY TO GO!

## ✅ COMPLETED SETUP

Your Wix Studio site now has:

- ✅ Cast Members collection with sample data (3 actors)
- ✅ Productions collection with "Romeo and Juliet"
- ✅ Auditions collection for casting management
- ✅ Integration with Wix Members system
- ✅ Integration with Wix Events system

## 📋 NEXT: WIX STUDIO IMPLEMENTATION

### Step 1: Access Your Site

Go to: https://jarretpeterson.wixstudio.com/rapa-theater

### Step 2: Create Event Details Page

1. Click **Pages & Menu** in left sidebar
2. Click **Add Page** → **Dynamic Page**
3. Choose **Events** collection
4. Name it "Event Details"

### Step 3: Design Your Page Layout

Add these elements by dragging from the **Add** panel:

**Header Section:**

```
📝 Title Text (ID: productionTitle)
📝 Subtitle Text (ID: playwright)
📝 Director Text (ID: director)
🏷️ Genre Text (ID: genre)
🖼️ Poster Image (ID: posterImage)
📄 Description Rich Text (ID: description)
```

**Cast Section:**

```
📋 Section Box (class: cast-section)
📝 Heading: "Meet the Cast"
🔍 Search Input (ID: filterCast)
🔄 Repeater (ID: castRepeater)
```

**Inside the Repeater:**

```
🖼️ Image (ID: actorImage)
📝 Name Text (ID: actorName)
📝 Specialties Text (ID: actorSpecialties)
📄 Bio Rich Text (ID: actorBio)
🔘 Button (ID: expandBioButton, text: "Read More")
```

### Step 4: Add the Code

1. Click **Code** icon (</>) in top toolbar
2. In the **Page** tab, paste code from `simplified-event-page.js`
3. In the **Global CSS** tab, paste styles from `event-details-styles.css`

### Step 5: Connect to Search Input

1. Select the search input (#filterCast)
2. In Properties panel, set **onChange** event to `filterCast_change`

### Step 6: Test Your Setup

1. **Preview** your page
2. The cast members should load automatically
3. Test the search functionality
4. Test the "Read More" buttons

## 🎨 STYLING TIPS

### Quick Visual Improvements:

- Set repeater to **Grid** layout (2-3 columns)
- Add **padding** to cast section (20-30px)
- Set actor images to **circular** shape
- Use **hover effects** on cast cards
- Add **shadow** to cast member cards

### Professional Color Scheme:

- **Primary**: #2c3e50 (dark blue-gray)
- **Secondary**: #3498db (blue)
- **Accent**: #e74c3c (red for highlights)
- **Background**: #f8f9fa (light gray)
- **Text**: #34495e (dark gray)

## 📱 RESPONSIVE DESIGN

The CSS includes:

- ✅ Mobile-optimized layout
- ✅ Touch-friendly buttons
- ✅ Flexible image sizing
- ✅ Readable typography

## 🔧 CUSTOMIZATION OPTIONS

### Add More Cast Information:

- Performance history
- Awards and achievements
- Social media links
- Role assignments
- Contact information

### Enhanced Interactivity:

- Cast member detail modals
- Photo galleries
- Video introductions
- Interactive cast directory

### Advanced Features:

- Cast availability calendar
- Role-based filtering
- Experience level badges
- Member login integration

## 🚀 LAUNCH CHECKLIST

- [ ] Event details page created
- [ ] All elements added with correct IDs
- [ ] Code added to page
- [ ] CSS styles applied
- [ ] Search functionality working
- [ ] Cast information displaying
- [ ] Mobile layout tested
- [ ] Page published

## 🎭 RESULT

Your audience will now see:

1. **Beautiful event pages** with production details
2. **Professional cast showcase** with photos and bios
3. **Interactive search** to find specific actors
4. **Mobile-friendly design** that works on all devices
5. **Direct integration** with your member system

This creates an engaging theater experience that helps audiences connect with performers and builds excitement for every RAPA production!

---

**Need Help?** All the code files are ready in the `/wix-frontend-code/` directory. Just copy and paste into Wix Studio!
