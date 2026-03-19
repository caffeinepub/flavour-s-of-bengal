# Flavour's Of Bengal

## Current State
The site has distance detection in `useDistance.ts` using OSRM for road routing. However:
- Restaurant coordinates are incorrect: `23.641, 88.545` (wrong location)
- Distance shows only in the hero badge and contact section
- There is no dedicated "GET DISTANCE" tab

## Requested Changes (Diff)

### Add
- A dedicated **GET DISTANCE** tab/section accessible from the navbar and as a named section on the page
- The tab shows a prominent "Get My Distance" button, the calculated road distance, and a link to open Google Maps directions from the customer's location to the restaurant
- A loading, success, denied, and error state for the GET DISTANCE tab UI

### Modify
- Fix restaurant coordinates in `useDistance.ts`:
  - RESTAURANT_LAT = 23.4148
  - RESTAURANT_LNG = 88.7195
- Update `ContactSection.tsx` Google Maps embed to use the correct place: `ChIJnWCoPN8rjjkRB5W8-v7YUsa` (Place ID from the verified Google Maps link)
- Add `GET DISTANCE` link to the navbar alongside other nav items

### Remove
- Nothing removed

## Implementation Plan
1. Fix `RESTAURANT_LAT` and `RESTAURANT_LNG` in `useDistance.ts`
2. Update Google Maps embed in `ContactSection.tsx` with correct Place ID
3. Create `GetDistanceSection.tsx` — a full-width section with:
   - A card showing the restaurant location
   - A "Get My Distance" button that triggers geolocation
   - Shows road distance result with a "Get Directions on Google Maps" deep-link
   - Loading spinner, error, and retry states
4. Add `getdistance` anchor link to `Navbar.tsx`
5. Include `<GetDistanceSection />` in `HomePage.tsx`
