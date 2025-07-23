# RAPA Event Details Page Implementation Guide

## 🎭 Creating Cast Display on Event Details Pages

### Step 1: Set Up Page Structure in Wix Studio

1. **Go to your Wix Studio site**: https://jarretpeterson.wixstudio.com/rapa-theater
2. **Navigate to Pages & Menu**
3. **Create a Dynamic Page**:
   - Choose "Events" as the collection
   - This creates URLs like `/events/[event-id]`

### Step 2: Add Page Elements

Add these elements to your event details page:

#### Production Information Section:

- **Text Element** with ID: `productionTitle`
- **Text Element** with ID: `playwright`
- **Text Element** with ID: `director`
- **Text Element** with ID: `genre`
- **Rich Text Element** with ID: `description`
- **Image Element** with ID: `posterImage`

#### Cast Members Section:

- **Section Container** with class: `cast-section`
- **Heading** text: "Meet the Cast"
- **Input Element** with ID: `filterCast` (for searching cast)
- **Repeater Element** with ID: `castRepeater`

#### Inside the Cast Repeater:

- **Image Element** with ID: `actorImage` (class: `actor-image`)
- **Text Element** with ID: `actorName` (class: `actor-name`)
- **Text Element** with ID: `actorSpecialties` (class: `actor-specialties`)
- **Rich Text Element** with ID: `actorBio` (class: `actor-bio`)
- **Button Element** with ID: `expandBioButton` (class: `expand-bio-btn`)

### Step 3: Add the Code

1. **Open the Code Panel** in Wix Studio (Developer Tools)
2. **Add the JavaScript code** from `event-details-page.js`
3. **Add the CSS styles** from `event-details-styles.css`

### Step 4: Configure Data Connections

The code automatically:

- ✅ Fetches the production linked to the current event
- ✅ Loads cast members with their photos and bios
- ✅ Displays member account information if linked
- ✅ Provides search/filter functionality

### Step 5: Page Layout Suggestions

```
┌─────────────────────────────────────┐
│          Event Header               │
│     (Title, Date, Venue)           │
├─────────────────────────────────────┤
│        Production Info              │
│   Poster | Title, Director,         │
│   Image  | Playwright, Genre        │
│          | Description              │
├─────────────────────────────────────┤
│           Meet the Cast             │
│     [Search Cast Members]           │
│                                     │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐    │
│  │ 👤  │ │ 👤  │ │ 👤  │ │ 👤  │    │
│  │Name │ │Name │ │Name │ │Name │    │
│  │Bio  │ │Bio  │ │Bio  │ │Bio  │    │
│  └─────┘ └─────┘ └─────┘ └─────┘    │
└─────────────────────────────────────┘
```

### Step 6: Testing the Integration

1. **Create a test event** in Wix Events
2. **Create a production** in your rapa-productions collection
3. **Link the production to the event** using the `event` field
4. **Add cast members** to the production
5. **View the event details page** to see cast information

### Step 7: Advanced Features

The implementation includes:

**🔍 Search Functionality**

- Search cast members by name or specialties
- Real-time filtering as you type

**📱 Responsive Design**

- Mobile-optimized layout
- Touch-friendly interactions

**🎨 Interactive Elements**

- Hover effects on cast cards
- Expandable biography sections
- Smooth animations

**🔗 Member Integration**

- Shows Wix member account names if linked
- Can extend to show member profile links

### Data Flow:

```
Event Page → Production Record → Cast Members → Member Accounts
     ↓              ↓                ↓              ↓
Event Details → Show Info → Actor Profiles → User Accounts
```

### Benefits:

✅ **Professional Presentation**: Beautiful cast showcase with photos and bios
✅ **Easy Management**: Update cast info through Wix Studio CMS
✅ **Member Integration**: Links to Wix member accounts
✅ **Mobile Responsive**: Works perfectly on all devices
✅ **SEO Friendly**: Rich content for search engines
✅ **User Engagement**: Interactive elements keep visitors engaged

This creates a professional theater website where each event shows detailed cast information, helping audiences connect with performers and building excitement for your productions!

---

## 🚀 QUICK START IMPLEMENTATION

### Phase 1: Set Up Sample Data (COMPLETED ✅)

I've already created sample data in your collections:

**Cast Members Created:**

- Sarah Johnson (Classical Theater, Musical Theater, Drama)
- Michael Chen (Musical Theater, Opera, Comedy)
- Emma Rodriguez (Dance, Musical Theater, Contemporary)

**Production Created:**

- "Romeo and Juliet" by William Shakespeare
- Director: Maria Gonzalez
- Venue: RAPA Main Theater
- Run: Sept 15 - Oct 15, 2025

### Phase 2: Wix Studio Implementation

1. **Login to Wix Studio**: https://jarretpeterson.wixstudio.com/rapa-theater

2. **Create Event Details Page**:

   - Go to **Pages & Menu**
   - Click **Add Page** → **Dynamic Page**
   - Select **Events** collection
   - Name it "Event Details"

3. **Add Page Elements** (Drag from Add Panel):

   **Production Info Section:**

   ```
   📝 Text Element (ID: productionTitle)
   📝 Text Element (ID: playwright)
   📝 Text Element (ID: director)
   📝 Text Element (ID: genre)
   📝 Rich Text Element (ID: description)
   🖼️ Image Element (ID: posterImage)
   ```

   **Cast Section:**

   ```
   📦 Section Container (class: cast-section)
   📝 Heading: "Meet the Cast"
   🔍 Input Element (ID: filterCast)
   🔄 Repeater Element (ID: castRepeater)
   ```

   **Inside Cast Repeater:**

   ```
   🖼️ Image (ID: actorImage, class: actor-image)
   📝 Text (ID: actorName, class: actor-name)
   📝 Text (ID: actorSpecialties, class: actor-specialties)
   📝 Rich Text (ID: actorBio, class: actor-bio)
   🔘 Button (ID: expandBioButton, class: expand-bio-btn)
   ```

4. **Add the Code**:

   - Click **Code** (</> icon) in the top toolbar
   - **Page Code**: Copy from `event-details-page.js`
   - **Global CSS**: Copy from `event-details-styles.css`

5. **Test the Integration**:
   - Create an event in Wix Events for "Romeo and Juliet"
   - Link the production to the event using the production's `event` field
   - Visit the event details page to see cast display

### Phase 3: Production Workflow

1. **Create Events** in Wix Events app
2. **Create Productions** in your rapa-productions collection
3. **Link them** using the `event` field in productions
4. **Add Cast Members** to productions via `castMembers` field
5. **Publish** and view beautiful cast displays

### 📋 Element ID Checklist

Use this checklist when adding elements in Wix Studio:

**Production Elements:**

- [ ] productionTitle
- [ ] playwright
- [ ] director
- [ ] genre
- [ ] description
- [ ] posterImage

**Cast Elements:**

- [ ] filterCast
- [ ] castRepeater
- [ ] actorImage (in repeater)
- [ ] actorName (in repeater)
- [ ] actorSpecialties (in repeater)
- [ ] actorBio (in repeater)
- [ ] expandBioButton (in repeater)

### 🎨 CSS Classes to Apply

**Section Classes:**

- `cast-section` → Main cast container
- `production-info` → Production details section

**Cast Card Classes:**

- `cast-member-card` → Individual cast cards
- `actor-image` → Actor photos
- `actor-name` → Actor names
- `actor-specialties` → Acting specialties
- `actor-bio` → Biography text
- `expand-bio-btn` → Read more buttons

### 🔧 Advanced Customization

**Custom Filters:**

- Add dropdown for specialty filtering
- Location-based cast filtering
- Experience level filtering

**Enhanced Display:**

- Add social media links for cast
- Role-specific information
- Performance history
- Awards and achievements

**Interactive Features:**

- Cast member detail pages
- Photo galleries
- Video introductions
- Audition footage

This implementation gives RAPA a professional, engaging way to showcase their talented performers and build audience excitement for every production! 🎭
