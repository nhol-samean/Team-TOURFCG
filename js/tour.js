
const tours = [
    {
        id: 1,
        title: "Kep National Park",
        location: "Kep",
        booked: "500+",
        price: 100,
        duration: "2 Day",
        image: "",
        review: "(1.1k reviews)",
        score: "4.5",
        description: `
Kep National Park is located in Kep Municipality,
Kep Province, Cambodia. It is a beautiful natural
destination featuring green forests, mountain trails,
and stunning coastal views.

Day 1: Nature and Mountain Exploration
Morning:
- Arrive in Kep and check in at your hotel.
- Visit Kep National Park and explore its forest trails.
- Enjoy hiking and discover the natural environment.

Afternoon:
- Continue exploring the mountain trails.
- Visit scenic viewpoints and take photographs.
- Relax and enjoy local food nearby.

Evening:
- Visit Sunset Rock to watch the beautiful sunset.
- Return to your hotel and enjoy dinner.

Day 2: Beach and Local Attractions
Morning:
- Enjoy breakfast and visit Kep Beach.
- Relax by the sea and enjoy the coastal scenery.

Afternoon:
- Visit Kep Crab Market.
- Try fresh seafood and the famous crab with Kampot pepper.

Evening:
- Take a final walk along the coast.
- Prepare for departure.

Safety: Follow designated hiking trails, wear comfortable
shoes, bring drinking water, and avoid exploring unfamiliar
areas alone. Check weather conditions before hiking.
`
    },

    {
        id: 2,
        title: "Rabbit Island (Koh Tonsay)",
        location: "Kep",
        booked: "800+",
        price: 80,
        duration: "2 Day",
        image: "",
        review: "(950 reviews)",
        score: "4.7",
        description: `
Rabbit Island, locally known as Koh Tonsay, is located
off the coast of Kep Municipality, Kep Province.
It is famous for its peaceful beaches, beautiful ocean
views, and relaxing tropical atmosphere.

Day 1: Island Arrival and Beach Activities
Morning:
- Arrive at Kep Pier and take a boat to Rabbit Island.
- Check in at your beach accommodation.
- Explore the island and enjoy the beautiful scenery.

Afternoon:
- Swim in suitable areas and relax on the beach.
- Enjoy fresh seafood at a local restaurant.
- Take photographs of the island and coastline.

Evening:
- Watch the sunset over the sea.
- Enjoy dinner and relax at your accommodation.

Day 2: Island Exploration and Return
Morning:
- Enjoy breakfast near the beach.
- Walk along the coastline and discover peaceful areas.
- Take photographs and enjoy the natural environment.

Afternoon:
- Have lunch and prepare for the return journey.
- Take a boat back to Kep mainland.

Evening:
- Explore Kep town or visit Kep Beach.
- Finish your trip and return home.

Safety: Choose reputable boat operators, wear life jackets,
check weather and sea conditions, and avoid swimming
during rough seas. Keep personal belongings secure.
`
    },

    {
        id: 3,
        title: "Kep Crab Market",
        location: "Kep",
        booked: "1k+",
        price: 50,
        duration: "1 Day",
        image: "",
        review: "(1.3k reviews)",
        score: "4.8",
        description: `
Kep Crab Market is located in Kep Municipality,
Kep Province, Cambodia. It is famous for fresh seafood,
especially local crabs and the popular Cambodian crab
cooked with Kampot pepper.

Day 1: Seafood and Coastal Experience
Morning:
- Arrive in Kep and visit Kep Crab Market.
- Explore the seafood market and observe local fishermen.
- Discover different types of fresh seafood.

Afternoon:
- Enjoy fresh crab with Kampot pepper at a local restaurant.
- Explore nearby seafood shops and local markets.
- Take photographs along the beautiful coastline.

Evening:
- Enjoy the sea view and sunset near the market.
- Relax at a local cafe before departure.

Safety: Choose restaurants with good hygiene, check food
prices before ordering, keep personal belongings secure,
and avoid consuming seafood that is not properly prepared.
`
    },

    {
        id: 4,
        title: "Kep Beach",
        location: "Kep",
        booked: "900+",
        price: 60,
        duration: "1 Day",
        image: "",
        review: "(1.2k reviews)",
        score: "4.6",
        description: `
Kep Beach is located in Kep Municipality, Kep Province.
It is a popular coastal destination featuring beautiful
sea views, relaxing surroundings, and fresh seafood.

Day 1: Beach Relaxation and Coastal Activities
Morning:
- Arrive at Kep Beach and enjoy the sea view.
- Walk along the beach and take photographs.
- Relax under the shade and enjoy the fresh air.

Afternoon:
- Enjoy swimming in suitable areas.
- Have lunch at a nearby seafood restaurant.
- Explore the surrounding coastal attractions.

Evening:
- Watch the beautiful sunset.
- Enjoy a relaxing walk along the beach.
- Prepare for departure.

Safety: Check sea conditions before swimming, stay in
safe swimming areas, supervise children, use sunscreen,
and keep personal belongings secure.
`
    },

    {
        id: 5,
        title: "Kep Mountain Cave",
        location: "Kep",
        booked: "300+",
        price: 45,
        duration: "1 Day",
        image: "",
        review: "(450 reviews)",
        score: "4.3",
        description: `
Kep Mountain Cave is a natural attraction in the
mountainous area of Kep Province, Cambodia.
The area offers opportunities to discover natural
rock formations and enjoy the surrounding landscape.

Day 1: Cave Exploration and Nature
Morning:
- Arrive in the mountain area of Kep.
- Explore the surrounding natural environment.
- Discover the rock formations and nearby viewpoints.

Afternoon:
- Visit the accessible cave areas with local guidance.
- Take photographs and enjoy the mountain scenery.
- Have lunch at a nearby local restaurant.

Evening:
- Return to Kep town.
- Relax and enjoy dinner before departure.

Safety: Follow authorized paths, avoid entering unstable
or restricted caves, wear suitable shoes, bring a flashlight,
and consider hiring an experienced local guide.
`
    },

    {
        id: 6,
        title: "Samakki Reangsey Pagoda",
        location: "Kep",
        booked: "250+",
        price: 30,
        duration: "1 Day",
        image: "",
        review: "(300 reviews)",
        score: "4.4",
        description: `
Samakki Reangsey Pagoda is a cultural and religious
attraction in Kep Province. It provides visitors with
an opportunity to experience Cambodian Buddhist
traditions and traditional pagoda architecture.

Day 1: Cultural and Religious Experience
Morning:
- Arrive at the pagoda and explore the temple grounds.
- Admire traditional Cambodian architecture.
- Learn about local Buddhist traditions.

Afternoon:
- Observe the peaceful surroundings.
- Learn about Cambodian religious customs.
- Explore nearby local attractions.

Evening:
- Enjoy a relaxing walk around Kep town.
- Have dinner at a local restaurant.

Safety: Wear appropriate clothing, maintain a quiet
atmosphere, follow temple rules, remove shoes where
required, and ask permission before taking photographs
of monks or religious ceremonies.
`
    },

    {
        id: 7,
        title: "Kep Butterfly Garden",
        location: "Kep",
        booked: "200+",
        price: 35,
        duration: "1 Day",
        image: "",
        review: "(250 reviews)",
        score: "4.2",
        description: `
Kep Butterfly Garden is a nature-based attraction
where visitors can discover the beauty of butterflies
and learn about their life cycles and natural habitats.

Day 1: Nature and Butterfly Discovery
Morning:
- Arrive at the butterfly garden.
- Explore the garden and observe different butterflies.
- Learn about butterfly species and their life cycles.

Afternoon:
- Take photographs of the butterflies and flowers.
- Discover the role of butterflies in the ecosystem.
- Enjoy lunch at a nearby restaurant.

Evening:
- Explore the surrounding area.
- Relax and prepare for departure.

Safety: Follow garden guidelines, avoid touching or
disturbing butterflies, stay on designated paths,
and check opening hours before visiting.
`
    },

    {
        id: 8,
        title: "Kep Pepper Farm",
        location: "Kep",
        booked: "350+",
        price: 60,
        duration: "1 Day",
        image: "",
        review: "(500 reviews)",
        score: "4.5",
        description: `
Pepper farms in the Kep and Kampot region offer
visitors an opportunity to discover Cambodia's
famous pepper-growing traditions.

Day 1: Agricultural and Local Food Experience
Morning:
- Arrive at a local pepper farm.
- Explore the pepper plantations.
- Learn how farmers grow and care for pepper plants.

Afternoon:
- Discover the harvesting and drying processes.
- Learn about different types of Cambodian pepper.
- Taste local pepper products and purchase souvenirs.

Evening:
- Enjoy local food at a nearby restaurant.
- Return to your accommodation or continue your journey.

Safety: Follow farm walking paths, avoid touching
agricultural equipment without permission, wear
comfortable shoes, and purchase products from
trusted local sources.
`
    },

    {
        id: 9,
        title: "Kep Fishing Village",
        location: "Kep",
        booked: "400+",
        price: 45,
        duration: "1 Day",
        image: "",
        review: "(380 reviews)",
        score: "4.4",
        description: `
Kep Fishing Village is located along the coastal area
of Kep Province. It offers visitors an opportunity
to experience the traditional lifestyle of Cambodian
fishing communities.

Day 1: Local Fishing Village Experience
Morning:
- Arrive at the fishing village.
- Observe fishing boats and local fishing activities.
- Discover how fishermen prepare their daily catch.

Afternoon:
- Visit local seafood markets.
- Learn about traditional fishing methods.
- Enjoy fresh seafood at a local restaurant.

Evening:
- Walk along the coastal area.
- Take photographs of the fishing boats and sunset.
- Return to your accommodation.

Safety: Respect local residents, ask permission before
entering private working areas, avoid disturbing fishermen,
and never board fishing boats without permission.
`
    },
    {
        id: 10,
        title: "Tatai Waterfall",
        location: "Koh Kong",
        booked: "700+",
        price: 100,
        duration: "2 Day",
        image: "",
        review: "(850 reviews)",
        score: "5",
        description: `
Tatai Waterfall is located in Koh Kong Province,
Cambodia. It is a beautiful natural attraction
surrounded by tropical forests, rocks, and flowing
freshwater along the Tatai River.

Day 1: Waterfall and River Exploration
Morning:
- Arrive in Koh Kong and check in at your accommodation.
- Travel to the Tatai River area.
- Take a boat trip through the beautiful river scenery.

Afternoon:
- Visit Tatai Waterfall.
- Enjoy swimming in suitable areas.
- Take photographs and relax in nature.

Evening:
- Enjoy dinner at a riverside restaurant or resort.
- Relax and enjoy the peaceful natural surroundings.

Day 2: Nature and Adventure
Morning:
- Enjoy breakfast near the river.
- Explore the surrounding forest.
- Enjoy kayaking or other available water activities.

Afternoon:
- Have lunch and enjoy the river views.
- Take photographs before leaving the area.

Evening:
- Return to Koh Kong town.
- Prepare for departure.

Safety: Use reputable boat operators, wear life jackets,
avoid slippery rocks, and stay away from strong currents.
Check weather conditions before water activities.
`
    },

    {
        id: 11,
        title: "Peam Krasop Wildlife Sanctuary",
        location: "Koh Kong",
        booked: "450+",
        price: 70,
        duration: "1 Day",
        image: "",
        review: "(600 reviews)",
        score: "4.7",
        description: `
Peam Krasop Wildlife Sanctuary is located in
Mondul Seima District, Koh Kong Province.
It is an important mangrove forest ecosystem
supporting diverse wildlife and marine habitats.

Day 1: Mangrove Forest and Wildlife Discovery
Morning:
- Arrive at Peam Krasop Wildlife Sanctuary.
- Explore the mangrove forest along wooden walkways.
- Observe the natural environment and local wildlife.

Afternoon:
- Visit scenic viewpoints and take photographs.
- Enjoy a boat trip through the surrounding waterways.
- Learn about mangrove conservation and biodiversity.

Evening:
- Enjoy local seafood in the nearby community.
- Return to Koh Kong town.

Safety: Stay on designated walkways, avoid disturbing
wildlife, follow conservation guidelines, and use
experienced boat operators.
`
    },

    {
        id: 12,
        title: "Chi Phat Community",
        location: "Koh Kong",
        booked: "350+",
        price: 150,
        duration: "2 Day",
        image: "",
        review: "(420 reviews)",
        score: "4.8",
        description: `
Chi Phat is an eco-tourism community located in
Thma Bang District, Koh Kong Province, within
the Cardamom Mountains. It is famous for its
beautiful forests, rivers, waterfalls, and community
tourism experiences.

Day 1: Community and Forest Exploration
Morning:
- Arrive at Chi Phat Community.
- Meet local community guides.
- Explore the village and learn about local lifestyles.

Afternoon:
- Enjoy jungle trekking or mountain biking.
- Discover the surrounding forest and natural scenery.
- Visit nearby rivers and scenic areas.

Evening:
- Enjoy traditional local food.
- Experience community hospitality.
- Stay at a local homestay or eco-lodge.

Day 2: Waterfall and Adventure Activities
Morning:
- Enjoy breakfast at your accommodation.
- Visit nearby waterfalls with a local guide.
- Enjoy nature walks and photography.

Afternoon:
- Enjoy kayaking or explore other community activities.
- Have lunch and prepare for departure.

Evening:
- Return to your next destination.

Safety: Book activities through the local community,
use experienced guides, stay with your group,
and prepare drinking water, appropriate clothing,
and basic first-aid supplies.
`
    },

    {
        id: 13,
        title: "Koh Kong Island",
        location: "Koh Kong",
        booked: "600+",
        price: 180,
        duration: "2 Day",
        image: "",
        review: "(700 reviews)",
        score: "4.8",
        description: `
Koh Kong Island, also known as Koh Kong Krao,
is a beautiful island in the coastal waters of
Koh Kong Province. It offers peaceful beaches,
natural landscapes, and beautiful ocean views.

Day 1: Island Adventure
Morning:
- Arrive at the departure point and take a boat to the island.
- Explore the island and discover its beautiful beaches.
- Enjoy the fresh sea air and coastal scenery.

Afternoon:
- Relax on the beach and swim in suitable areas.
- Enjoy a picnic or local seafood.
- Take photographs of the island.

Evening:
- Watch the sunset over the sea.
- Enjoy dinner and stay at an authorized accommodation
  if overnight facilities are available.

Day 2: Beach Relaxation and Return
Morning:
- Enjoy breakfast and explore the coastline.
- Take photographs and relax near the beach.

Afternoon:
- Prepare for the return boat journey.
- Travel back to the mainland.

Evening:
- Return to Koh Kong town and finish your trip.

Safety: Arrange trips with reliable boat operators,
check weather and sea conditions, wear life jackets,
and confirm return transportation before departure.
`
    },

    {
        id: 14,
        title: "Koh Sdach",
        location: "Koh Kong",
        booked: "300+",
        price: 120,
        duration: "2 Day",
        image: "",
        review: "(400 reviews)",
        score: "4.6",
        description: `
Koh Sdach is located in Kiri Sakor District,
Koh Kong Province. It is a coastal island community
known for fishing activities, marine life, and
beautiful surrounding islands.

Day 1: Island and Fishing Village Exploration
Morning:
- Arrive at Koh Sdach and check in at your accommodation.
- Explore the local fishing village.
- Observe traditional fishing activities.

Afternoon:
- Take a boat trip around nearby islands.
- Enjoy the beautiful coastal scenery.
- Taste fresh seafood at a local restaurant.

Evening:
- Relax near the coast.
- Enjoy dinner and experience local island life.

Day 2: Marine Activities and Relaxation
Morning:
- Enjoy breakfast and explore the island.
- Enjoy snorkeling in suitable locations with local guidance.

Afternoon:
- Relax on the beach and take photographs.
- Have lunch and prepare for departure.

Evening:
- Return to the mainland.

Safety: Choose experienced boat operators, wear life
jackets, use appropriate snorkeling equipment, and
follow local guidance during water activities.
`
    },

    {
        id: 15,
        title: "Kbal Chhay / Koh Por Waterfall",
        location: "Koh Kong",
        booked: "280+",
        price: 65,
        duration: "1 Day",
        image: "",
        review: "(350 reviews)",
        score: "4.5",
        description: `
Kbal Chhay / Koh Por Waterfall is a natural attraction
in Koh Kong Province, surrounded by forests,
rock formations, and freshwater streams.

Day 1: Waterfall and Nature Experience
Morning:
- Arrive at the waterfall area.
- Explore the surrounding natural environment.
- Enjoy walking and discovering the forest scenery.

Afternoon:
- Visit accessible waterfall viewpoints.
- Enjoy swimming only in designated safe areas.
- Take photographs and relax near the waterfall.

Evening:
- Enjoy local food at a nearby restaurant.
- Return to Koh Kong town.

Safety: Avoid climbing slippery rocks, stay away from
strong water currents, especially during rainy weather,
and follow instructions from local site managers.
`
    },

    {
        id: 16,
        title: "Lam Da Beach",
        location: "Koh Kong",
        booked: "250+",
        price: 75,
        duration: "1 Day",
        image: "",
        review: "(320 reviews)",
        score: "4.4",
        description: `
Lam Da Beach is a coastal destination in Koh Kong
Province, offering a peaceful environment for visitors
who enjoy natural beaches and beautiful sea views.

Day 1: Beach Relaxation and Coastal Exploration
Morning:
- Arrive at Lam Da Beach.
- Explore the coastline and enjoy the natural scenery.
- Walk along the beach and take photographs.

Afternoon:
- Relax under the shade of trees.
- Enjoy swimming in suitable areas.
- Have a picnic or enjoy local food.

Evening:
- Watch the sunset and enjoy the peaceful atmosphere.
- Prepare for the return journey.

Safety: Check tides and weather conditions, avoid
swimming in areas with strong waves, travel with
companions, and bring enough drinking water.
`
    },

    {
        id: 17,
        title: "Sner Beach",
        location: "Koh Kong",
        booked: "180+",
        price: 60,
        duration: "1 Day",
        image: "",
        review: "(220 reviews)",
        score: "4.3",
        description: `
Sner Beach is a coastal destination in Koh Kong
Province. It offers visitors an opportunity to enjoy
the natural coastal environment and peaceful scenery.

Day 1: Coastal Discovery and Relaxation
Morning:
- Travel to Sner Beach.
- Explore the coastline and enjoy the sea views.
- Walk along the beach and take photographs.

Afternoon:
- Relax near the beach and enjoy the natural surroundings.
- Enjoy a picnic or local food if available.
- Explore the surrounding coastal area.

Evening:
- Enjoy the sunset and prepare for departure.
- Return to your accommodation.

Safety: Confirm road access and local conditions
before travelling. Avoid swimming during rough sea
conditions and follow local safety advice.
`
    },

    {
        id: 18,
        title: "Cardamom Mountains",
        location: "Koh Kong",
        booked: "500+",
        price: 200,
        duration: "3 Day",
        image: "",
        review: "(650 reviews)",
        score: "4.9",
        description: `
The Cardamom Mountains are one of Cambodia's
most important natural landscapes, extending
across several southwestern provinces, including
Koh Kong. The region is famous for tropical rainforests,
waterfalls, rivers, and rich biodiversity.

Day 1: Forest Exploration
Morning:
- Arrive in the Cardamom Mountains region.
- Meet your local trekking guide.
- Begin exploring the tropical rainforest.

Afternoon:
- Enjoy jungle trekking and discover local biodiversity.
- Observe birds and other wildlife from a safe distance.
- Visit nearby rivers and natural viewpoints.

Evening:
- Enjoy dinner at a local community accommodation.
- Experience the peaceful forest environment.

Day 2: Waterfalls and Adventure
Morning:
- Enjoy breakfast and prepare for outdoor activities.
- Trek to nearby waterfalls with your local guide.
- Explore the surrounding forest.

Afternoon:
- Enjoy kayaking or mountain biking where available.
- Take photographs and relax in nature.

Evening:
- Return to your accommodation.
- Enjoy local food and rest.

Day 3: Community and Cultural Experience
Morning:
- Enjoy breakfast and visit a nearby local community.
- Learn about traditional lifestyles and conservation.
- Discover local agricultural activities.

Afternoon:
- Enjoy lunch and purchase local products.
- Prepare for the return journey.

Evening:
- Return to Koh Kong town or your next destination.

Safety: Always travel with experienced local guides,
stay with your group, avoid disturbing wildlife,
prepare sufficient water and first-aid supplies,
and avoid trekking during severe weather.
`
    },

    // ==================== MONDULKIRI ====================
    {
        id: 19,
        title: "Bou Sra Waterfall",
        location: "Mondulkiri",
        booked: "800+",
        price: 150,
        duration: "2 Day",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLOodADenD_1fkfs6mowcG_iTQg5i4_bVJCq0AWvMvfHJxjqfOZ3noWqGdXoRh7yq472NK9V-TE75dejkC0zGGkhfRh_9XwJwoJ78jE3AhRxeyGDx3kXofcP-QABj4l0pHQWNF4O1xd8zsGRKlhHbS9JfNj6iY5ztPhn9sVWBP6UhkKspGnEGWpQtP/s1600-rw/Bousra%20Waterfall%201.webp",
        review: "(520 reviews)",
        score: "4.8",
        description: `
Bou Sra Waterfall is the largest and most famous waterfall in Mondulkiri province, celebrated for its dramatic three-tier cascade surrounded by lush tropical forests and cool mountain air.

Day 1: Journey and Waterfall Exploration
Morning:
- Depart for Mondulkiri province and arrive in Sen Monorom.
- Meet your local guide and head toward Bou Sra Eco Park.
- Enjoy a scenic walk through the surrounding jungle trails.

Afternoon:
- Explore the upper and lower tiers of Bou Sra Waterfall.
- Take photographs and enjoy the refreshing mist and natural pool.
- Experience optional ziplining over the forest canopy.

Evening:
- Check in to a local eco-lodge or resort.
- Enjoy a traditional Khmer or Bunong dinner.

Day 2: Forest Trails and Return
Morning:
- Enjoy breakfast surrounded by cool mountain breezes.
- Take a short morning walk to nearby viewpoints and coffee stalls.
- Purchase local wild honey and forest products.

Afternoon:
- Enjoy lunch in Sen Monorom town.
- Prepare for your return journey.

Evening:
- Arrive back at your destination.

Safety: Always stay behind safety barriers near slippery rocks, swim only in designated safe zones, wear sturdy footwear, and follow local guide instructions during the rainy season.
`
    },

    {
        id: 20,
        title: "Mondulkiri Project",
        location: "Mondulkiri",
        booked: "1,200+",
        price: 180,
        duration: "2 Day",
        image: "https://www.mondulkiriproject.org/wp-content/uploads/2026/06/mondulkiri-project-elephants-river-jungle-1024x1024.jpg",
        review: "(890 reviews)",
        score: "4.9",
        description: `
The Mondulkiri Project is an ethical elephant sanctuary and forest conservation initiative where visitors can learn about elephant rescue and enjoy a meaningful wildlife experience in their natural habitat.

Day 1: Ethical Elephant Sanctuary Experience
Morning:
- Arrive at the Mondulkiri Project meeting point and transfer to the sanctuary.
- Receive an introduction to elephant conservation and sanctuary rules.
- Walk into the protected jungle to observe rescued elephants roaming freely.

Afternoon:
- Prepare natural treats and feed the elephants under guide supervision.
- Walk alongside the elephants down to the jungle river.
- Watch the elephants bathe and play in the water.

Evening:
- Stay overnight in a rustic jungle lodge or hammock camp.
- Enjoy a communal dinner and learn about indigenous Bunong culture.

Day 2: Jungle Trekking and Waterfall Visit
Morning:
- Wake up to the sounds of the rainforest and enjoy breakfast.
- Embark on a guided jungle trek through protected community forest.
- Visit a secluded forest waterfall for a refreshing swim.

Afternoon:
- Return to the base camp for a local lunch.
- Transfer back to Sen Monorom town.

Evening:
- Depart for your next destination.

Safety: Never ride elephants, maintain a respectful distance as instructed by mahouts, bring insect repellent and trekking shoes, and carry sufficient drinking water.
`
    },

    {
        id: 21,
        title: "Sea Forest Resort",
        location: "Mondulkiri",
        booked: "650+",
        price: 140,
        duration: "2 Day",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/cb/94/73/caption.jpg?w=1200&h=900&s=1",
        review: "(410 reviews)",
        score: "4.7",
        description: `
Sea Forest Resort offers breathtaking panoramic views over an endless ocean of green hills and pine forests in Mondulkiri, making it an ideal retreat for nature lovers and photography enthusiasts.

Day 1: Scenic Hills and Sunset Views
Morning:
- Arrive in Mondulkiri and check in to Sea Forest Resort.
- Settle into your hillside bungalow overlooking the forest valley.
- Enjoy a welcome drink with panoramic mountain views.

Afternoon:
- Stroll through the landscaped gardens and scenic viewing decks.
- Capture stunning landscape photos of the rolling green canopy.
- Relax at the hilltop cafe with locally grown Mondulkiri coffee.

Evening:
- Watch the sunset cast golden light across the sea of trees.
- Enjoy dinner at the resort restaurant in the cool evening air.

Day 2: Morning Mist and Nature Walk
Morning:
- Wake up early to witness morning mist drifting over the forest valley.
- Enjoy breakfast overlooking the mountains.
- Take a peaceful nature walk along the surrounding pine-covered ridges.

Afternoon:
- Check out and visit nearby local markets for souvenirs.
- Prepare for your departure.

Evening:
- Return to your destination.

Safety: Bring warm clothing as temperatures drop significantly at night and early morning, stay on marked viewing platforms, and watch your step on sloped pathways.
`
    },

    {
        id: 22,
        title: "Romnea Waterfall",
        location: "Mondulkiri",
        booked: "400+",
        price: 120,
        duration: "1 Day",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgHwYFBBuK5N455kJ73V5Y9tUk5bysUmUfWufUDdswQCGAWBM6JyU7OTu-i92_h3qy97uX5i3IpShP5IDvaqPVpaHMQweNyUMcxn7UsH_zGH5du946T5iD3SUcGFSazebzJBaNf5blRXfgQGF8dNu7wdhR4grqFGwIKamGLYHBMKHfJELu6xUSh5P86hRQ/s1280/1.jpg",
        review: "(310 reviews)",
        score: "4.6",
        description: `
Romnea Waterfall is a peaceful natural cascade tucked away amidst lush forests, bamboo groves, and rolling hills, offering a tranquil escape away from crowded tourist spots.

Day 1: Peaceful Waterfall and Forest Retreat
Morning:
- Depart from Sen Monorom toward Romnea Waterfall.
- Drive through scenic countryside and coffee plantations.
- Arrive at the waterfall entrance and walk down the shaded forest path.

Afternoon:
- Relax beside the wide, gentle cascades of Romnea Waterfall.
- Enjoy a picnic lunch on the riverbank surrounded by nature.
- Take photos of the serene forest scenery and clear streams.

Evening:
- Head back to Sen Monorom town before dusk.
- Enjoy dinner at a local restaurant.

Safety: Wear non-slip sandals or water shoes when walking near wet rocks, keep valuables dry, and avoid deep currents during peak rainy months.
`
    },

    {
        id: 23,
        title: "Sen Monorom Waterfall",
        location: "Mondulkiri",
        booked: "550+",
        price: 110,
        duration: "1 Day",
        image: "https://d30rwgcdkx0urh.cloudfront.net/uploads/h2-the-bou-sraa-falls-658-1688115379.jpg",
        review: "(390 reviews)",
        score: "4.6",
        description: `
Located just minutes from the provincial capital, Sen Monorom Waterfall provides a refreshing natural setting with shaded picnic spots, gentle cascades, and soothing forest scenery.

Day 1: Relaxing Nature Escape
Morning:
- Travel a short distance from Sen Monorom town center to the waterfall.
- Walk along the tree-lined trails leading to the river.
- Enjoy the fresh morning air and tranquil sound of rushing water.

Afternoon:
- Relax in a riverside hut and enjoy local Khmer snacks and lunch.
- Dip your feet in the cool mountain stream and take photographs.
- Explore the surrounding greenery and small forest paths.

Evening:
- Return to town for sunset views and dinner.

Safety: Supervise children closely near the water, avoid climbing wet boulders, and dispose of all litter properly to keep the forest clean.
`
    },

    {
        id: 24,
        title: "Chrey Thom Waterfall",
        location: "Mondulkiri",
        booked: "350+",
        price: 130,
        duration: "1 Day",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/49/b9/fd/the-waterfall-is-really.jpg?w=600&h=400&s=1",
        review: "(280 reviews)",
        score: "4.7",
        description: `
Chrey Thom Waterfall is known for its wide curtain of flowing water framed by ancient trees and peaceful forest landscapes, making it a hidden gem for quiet nature exploration.

Day 1: Forest Cascade Adventure
Morning:
- Depart from Sen Monorom with a local guide toward Chrey Thom Waterfall.
- Enjoy scenic views of Mondulkiri's rolling hills along the way.
- Descend the trail into the shaded valley where the waterfall flows.

Afternoon:
- Admire the wide cascade and towering trees surrounding the pool.
- Enjoy a packed lunch and unwind in the peaceful natural environment.
- Capture photographs of the waterfall and surrounding flora.

Evening:
- Return to Sen Monorom town for dinner and rest.

Safety: Travel with a local guide if visiting during the wet season, wear sturdy footwear for steep steps, and carry drinking water.
`
    },

    {
        id: 25,
        title: "Pida Coffee Farm",
        location: "Mondulkiri",
        booked: "480+",
        price: 115,
        duration: "1 Day",
        image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/545621977.jpg?k=40e5126fa81d51038e1d0205620f500a6802459605c544ba783560e7da6edb45&o=&hp=1",
        review: "(340 reviews)",
        score: "4.8",
        description: `
Pida Coffee Farm invites visitors to experience Mondulkiri's famous highland coffee culture, offering freshly roasted brews alongside sweeping views of lush green plantations.

Day 1: Highland Coffee Tour and Tasting
Morning:
- Arrive at Pida Coffee Farm in the cool morning hours.
- Take a guided walk through rows of Arabica and Robusta coffee trees.
- Learn about sustainable farming, harvesting, and roasting processes.

Afternoon:
- Enjoy a freshly brewed cup of Mondulkiri coffee on the terrace.
- Relax while taking in panoramic views of the green plantations and hills.
- Purchase freshly roasted coffee beans and local honey as souvenirs.

Evening:
- Return to your accommodation in Sen Monorom.

Safety: Wear sun protection and comfortable walking shoes while touring the plantation slopes, and stay on designated farm paths.
`
    },

    {
        id: 26,
        title: "Phnom Dos Kramom",
        location: "Mondulkiri",
        booked: "600+",
        price: 100,
        duration: "1 Day",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrZ_MnqEulzHF0k0tERcYeXjU2QBKJazF4AM4v32Udah3chwQkWiK4g5ppJEtD1P1GicFyHpf1M73sSi5y2Yurg7PYCRPFdhzKgg1dMRPnIWAkrdayxCmBOTrnkYkNK14VsVw5n60FUlhDP1fNBVhsq5pzMdWVbntC7bh78R9TyyfNNnBy2mvpSKvW/s1440/5.jpg",
        review: "(450 reviews)",
        score: "4.7",
        description: `
Phnom Dos Kramom is a sacred hilltop viewpoint overlooking Sen Monorom, offering sweeping 360-degree mountain panoramas, cool breezes, and deep cultural significance for the indigenous Bunong people.

Day 1: Hilltop Panorama and Cultural Visit
Morning:
- Ascend to the summit of Phnom Dos Kramom.
- Visit the sacred shrine revered by local Bunong communities.
- Enjoy crisp mountain air and panoramic views of the surrounding valleys.

Afternoon:
- Explore the hilltop trails and relax at the scenic lookout points.
- Learn about local legends and cultural traditions connected to the mountain.

Evening:
- Stay for a spectacular sunset over the rolling hills of Mondulkiri.
- Descend to Sen Monorom town for dinner.

Safety: Dress respectfully when visiting the sacred shrine, bring a light jacket for windy hilltop conditions, and drive carefully on the winding hill road.
`
    },

    {
        id: 27,
        title: "Pine Tree Plantation",
        location: "Mondulkiri",
        booked: "520+",
        price: 105,
        duration: "1 Day",
        image: "https://naturelodgecambodia.com/assets/images/rubber-trees-6-2000x1125-800x600.jpg",
        review: "(380 reviews)",
        score: "4.7",
        description: `
Mondulkiri's Pine Tree Plantation offers a serene woodland atmosphere where towering pine trees line quiet trails, creating a refreshing outdoor escape ideal for walking and photography.

Day 1: Woodland Walk and Outdoor Picnic
Morning:
- Arrive at the Pine Tree Plantation in the cool morning air.
- Walk along peaceful trails shaded by tall, fragrant pine trees.
- Enjoy birdwatching and the tranquil atmosphere of the highland woods.

Afternoon:
- Set up a relaxing picnic beneath the pine canopy.
- Take scenic photographs along the symmetrical rows of trees.
- Unwind in nature away from the bustle of the city.

Evening:
- Head back to Sen Monorom town before dark.

Safety: Avoid lighting fires or smoking in the pine forest, stay on main walking trails, and bring water and light outerwear.
`
    },

    // ==================== BATTAMBANG ====================
    {
        id: 28,
        title: "Phnom Sampeau",
        location: "Battambang",
        booked: "1,500+",
        price: 130,
        duration: "1 Day",
        image: "https://visitcambodia.com/uploads/0001/1516/2026/02/02/phnom-sampov1.jpg",
        review: "(1,120 reviews)",
        score: "4.9",
        description: `
Phnom Sampeau is a dramatic limestone mountain near Battambang featuring hilltop pagodas, poignant historical caves, sweeping countryside views, and a world-famous bat exodus at sunset.

Day 1: Hilltop Temples, Caves, and Sunset Bat Exodus
Morning:
- Depart from Battambang city to Phnom Sampeau.
- Climb or take a motorbike up the winding mountain road to the hilltop temples.
- Admire panoramic views of rice paddies and sugar palm trees.

Afternoon:
- Visit the historic caves and learn about the region's past.
- Explore the mountain shrines and watch playful macaques from a safe distance.
- Descend to the base of the mountain in the late afternoon.

Evening:
- Find a viewing spot near the Bat Cave before sunset.
- Witness millions of bats streaming out into the twilight sky in a mesmerizing ribbon.
- Return to Battambang city for dinner.

Safety: Keep personal belongings secure around monkeys, wear comfortable shoes for steep stairways, and avoid standing directly beneath the cave entrance.
`
    },

    {
        id: 29,
        title: "Bamboo Train",
        location: "Battambang",
        booked: "1,800+",
        price: 110,
        duration: "1 Day",
        image: "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/933c7783b9e468977b61ad0dd3084e1c2fa34454ebbe1a90e57413d2ff36c3e6.png",
        review: "(1,350 reviews)",
        score: "4.8",
        description: `
Battambang's famous Bamboo Train (Norry) offers an unforgettable open-air ride on a motorized bamboo platform gliding across scenic countryside tracks and lush green rice fields.

Day 1: Countryside Bamboo Train Adventure
Morning:
- Arrive at the Bamboo Train station outside Battambang town.
- Board your handcrafted bamboo platform and meet your local driver.
- Ride through picturesque villages, bridges, and expansive rice paddies.

Afternoon:
- Experience the unique tradition of dismantling the train when meeting oncoming carts.
- Stop at the turnaround village to browse local handicrafts and cold drinks.
- Ride back through the breezy countryside landscape.

Evening:
- Return to Battambang city center to relax and enjoy local cuisine.

Safety: Keep hands, feet, and loose items inside the bamboo platform while moving, hold onto your hat, and follow your driver's instructions during track crossings.
`
    },

    {
        id: 30,
        title: "Wat Banan",
        location: "Battambang",
        booked: "900+",
        price: 120,
        duration: "1 Day",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaJmxYiRIJhwctfR9cITuE87awY2V-rgXgNR9u0rPXJQjIGGKZUyXH0MQ&s=10",
        review: "(680 reviews)",
        score: "4.8",
        description: `
Wat Banan is an atmospheric 11th-century Angkorian hilltop temple featuring five sandstone towers, stone stairways, and sweeping views over Battambang's countryside and Sangkae River.

Day 1: Ancient Hilltop Temple Exploration
Morning:
- Travel along the scenic Sangkae River road from Battambang to Wat Banan.
- Ascend the 358-step laterite staircase to the temple summit.
- Explore the five ancient towers and intricate stone carvings.

Afternoon:
- Enjoy panoramic views of surrounding villages, vineyards, and green fields.
- Relax in the shaded picnic area at the base of the hill and sample fresh local fruit.

Evening:
- Return to Battambang city for sunset along the riverfront.

Safety: Take your time climbing the steep stone steps, bring plenty of water, and wear sun protection and sturdy walking shoes.
`
    },

    {
        id: 31,
        title: "Wat Ek Phnom",
        location: "Battambang",
        booked: "850+",
        price: 115,
        duration: "1 Day",
        image: "https://www.discoverimages.com/p/251/wat-ek-phnom-temple-ruins-battambang-province-19353997.jpg.webp",
        review: "(610 reviews)",
        score: "4.7",
        description: `
Wat Ek Phnom is an 11th-century sandstone temple ruin set beside a peaceful lotus pond and a towering modern Buddha statue, showcasing rich Khmer history and quiet rural charm.

Day 1: Temple Ruins and Countryside Villages
Morning:
- Drive through traditional villages and rice fields north of Battambang.
- Arrive at Wat Ek Phnom and admire the giant white Buddha statue.
- Explore the ancient sandstone temple ruins and carved lintels.

Afternoon:
- Stroll around the lotus ponds and active pagoda grounds.
- Visit nearby village workshops making traditional rice paper and prahok.

Evening:
- Return to Battambang town for dinner.

Safety: Watch your step around uneven ancient stones, dress modestly when entering active pagoda areas, and stay hydrated.
`
    },

   {
        id: 32,
        title: "Bat Cave",
        location: "Battambang",
        booked: "1,400+",
        price: 100,
        duration: "1 Day",
        image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/12/5c/13/ab.jpg",
        review: "(980 reviews)",
        score: "4.9",
        description: `
The Bat Cave at Phnom Sampeau offers one of Cambodia's most extraordinary natural wildlife spectacles, as millions of wrinkle-lipped bats pour into the evening sky at dusk.

Day 1: Evening Bat Exodus Spectacle
Morning:
- Explore Battambang's countryside villages and local craft markets.
- Enjoy a relaxed local lunch in town.

Afternoon:
- Travel to the base of Phnom Sampeau in the late afternoon.
- Settle into a comfortable viewing spot facing the cliffside cave mouth.

Evening:
- Watch thousands upon thousands of bats emerge in a continuous swirling stream for nearly an hour.
- Capture dramatic silhouette photographs against the sunset sky.
- Return to Battambang for dinner.

Safety: Observe quietly without using bright flashlights or lasers toward the cave, keep a respectful distance, and bring insect repellent for dusk.
`
    },

    {
        id: 33,
        title: "Battambang Colonial Buildings",
        location: "Battambang",
        booked: "750+",
        price: 95,
        duration: "1 Day",
        image: "https://i.pinimg.com/736x/64/62/12/6462129f59627e6e530a6c582b521707.jpg",
        review: "(540 reviews)",
        score: "4.7",
        description: `
Battambang's historic center preserves some of Cambodia's finest French colonial and mid-century architecture, featuring pastel shophouses, heritage mansions, and vibrant riverside streets.

Day 1: Heritage Architecture Walking Tour
Morning:
- Begin a guided walking tour along Streets 1, 2, and 3 near the Sangkae River.
- Admire well-preserved French colonial shophouses, wooden shutters, and vintage facades.
- Visit the former Governor's Residence and historic local markets.

Afternoon:
- Stop at a heritage cafe housed in a restored colonial building for lunch and coffee.
- Browse local art galleries and boutique shops tucked into historic alleyways.

Evening:
- Enjoy a sunset stroll along the river promenade and dine at a local restaurant.

Safety: Watch for traffic when crossing streets and taking photos, wear comfortable walking shoes, and carry sun protection.
`
    },

    {
        id: 34,
        title: "Wat Samrong Knong",
        location: "Battambang",
        booked: "500+",
        price: 100,
        duration: "1 Day",
        image: "https://www.cambotours.com/uploads/wat-samrong-knong.jpg",
        review: "(370 reviews)",
        score: "4.6",
        description: `
Wat Samrong Knong is one of Battambang's oldest pagodas, blending peaceful temple grounds and ancient brick stupas with an important historical memorial site reflecting Cambodia's past.

Day 1: Historical and Cultural Reflection
Morning:
- Travel to Wat Samrong Knong in a quiet rural neighborhood of Battambang.
- Walk through the tranquil pagoda grounds and admire the centuries-old brick stupa.
- Learn about the pagoda's history from local guides.

Afternoon:
- Visit the nearby memorial stupa and reflect on Cambodia's modern history.
- Explore the surrounding village greenery and local fruit orchards.

Evening:
- Return to Battambang town for dinner and rest.

Safety: Dress modestly covering shoulders and knees, maintain a respectful and quiet demeanor on temple grounds, and stay hydrated.
`
    },

    {
        id: 35,
        title: "Phare Ponleu Selpak",
        location: "Battambang",
        booked: "1,600+",
        price: 125,
        duration: "1 Day",
        image: "https://phareps.org/wp-content/uploads/2025/06/IMG_0127-1-scaled.jpg",
        review: "(1,250 reviews)",
        score: "4.9",
        description: `
Phare Ponleu Selpak is a renowned Cambodian non-profit arts school and circus in Battambang, empowering local youth through acrobatics, theater, live music, and visual arts.

Day 1: Cambodian Circus and Creative Arts Experience
Morning:
- Visit the Phare Ponleu Selpak campus to tour the visual arts, music, and performance schools.
- Learn how the organization supports education and community development through the arts.

Afternoon:
- Browse student artwork at the campus gallery and enjoy refreshments at the cafe.
- Relax in Battambang town before the evening show.

Evening:
- Take your seat under the big top tent for an electrifying live circus performance.
- Experience high-energy acrobatics, storytelling, and traditional Khmer music.
- Return to your accommodation after the show.

Safety: Arrive early to secure good seating, follow photography guidelines during live performances, and keep personal items secure.
`
    },

    {
        id: 36,
        title: "Sek Sak Resort",
        location: "Battambang",
        booked: "450+",
        price: 110,
        duration: "1 Day",
        image: "https://www.guidetrip.info/asset/img/gallery_generate/222_6090cdceb80df.jpeg",
        review: "(320 reviews)",
        score: "4.6",
        description: `
Sek Sak Resort is a tranquil riverside nature retreat in Battambang province, offering lush greenery, shaded bamboo huts, and calm flowing waters ideal for unwinding in nature.

Day 1: Riverside Relaxation and Nature Escape
Morning:
- Depart from Battambang city toward Sek Sak Resort in Ratanak Mondul district.
- Enjoy scenic countryside views of orchards and rolling hills along the way.
- Arrive at the resort and settle into a shaded riverside hut.

Afternoon:
- Relax beside the clear river and enjoy a traditional Khmer lunch.
- Take a peaceful walk through the green surroundings and bamboo groves.
- Unwind in a hammock and enjoy the quiet natural scenery.

Evening:
- Return to Battambang city before dark for dinner.

Safety: Swim only in shallow, calm areas of the river, supervise children near the water, and bring insect repellent and extra clothes.
`
    },
{
  id: 37,
  title: "Royal Palace",
  location: "Phnom Penh",
  booked: "900+",
  price: 75,
  duration: "1 Day",
  image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/e4/ce/b1/20171006-093816-01-largejpg.jpg?w=900&h=-1&s=1",
  review: "(450 reviews)",
  score: "4.8",
  description: `
The Royal Palace is one of Phnom Penh's most famous landmarks, serving as the official residence of the King of Cambodia. It features beautiful Khmer architecture, golden rooftops, and peaceful gardens.

Day 1: Exploring the Royal Palace
Morning:
- Arrive at the Royal Palace and explore its beautiful architectural design.
- Visit the Throne Hall and admire its impressive Khmer-style decorations.
- Walk through the palace gardens and enjoy the peaceful atmosphere.

Afternoon:
- Visit the Silver Pagoda and admire its remarkable religious treasures.
- Learn about Cambodian royal history and cultural traditions.
- Take photographs of the palace's beautiful exterior.

Safety: Follow palace dress codes, wear appropriate clothing, respect restricted areas, and avoid touching historical objects.
`
},
{
  id: 38,
  title: "Silver Pagoda",
  location: "Phnom Penh",
  booked: "750+",
  price: 80,
  duration: "1 Day",
  image: "https://christinairtours.com/userfiles/thumbs/the-silver-pagoda-phnom-penh.jpg",
  review: "(380 reviews)",
  score: "4.7",
  description: `
The Silver Pagoda is an important Buddhist temple located within the Royal Palace complex. It is famous for its silver-tiled floor, beautiful Buddha statues, and valuable religious treasures.

Day 1: Discovering the Silver Pagoda
Morning:
- Enter the Royal Palace complex and visit the Silver Pagoda.
- Admire the traditional Khmer architecture and detailed decorations.
- Learn about the history and religious significance of the pagoda.

Afternoon:
- Explore the surrounding gardens and statues.
- Observe the beautiful Buddhist artwork and cultural details.
- Enjoy the peaceful atmosphere of this historic site.

Safety: Dress modestly, remove your shoes when required, respect religious customs, and avoid disturbing worshippers.
`
},
{
  id: 39,
  title: "National Museum of Cambodia",
  location: "Phnom Penh",
  booked: "650+",
  price: 50,
  duration: "1 Day",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVBg_eMYCEn78YvjoZ88rXZog7JPBGYSp76TKjXAr2-2f0c82EUoGRaY8&s=10",
  review: "(290 reviews)",
  score: "4.6",
  description: `
The National Museum of Cambodia is a cultural institution that preserves and displays Cambodia's rich historical and artistic heritage. It features an extensive collection of Khmer sculptures, ancient artifacts, and traditional artworks.

Day 1: A Journey Through Cambodian History
Morning:
- Arrive at the museum and admire its traditional Khmer-style architecture.
- Explore galleries featuring ancient Khmer sculptures and artifacts.
- Discover historical objects from the Angkorian period.

Afternoon:
- Learn about Cambodia's artistic and cultural development.
- Explore traditional religious sculptures and historical displays.
- Relax in the beautiful central courtyard garden.

Safety: Follow museum photography rules, avoid touching exhibits, and keep personal belongings secure.
`
},
{
  id: 40,
  title: "Wat Phnom",
  location: "Phnom Penh",
  booked: "800+",
  price: 70,
  duration: "1 Day",
  image: "https://www.mingliangtravel.com/wp-content/uploads/2016/10/WatPhnom_PhnomPenh_2005_2.jpg",
  review: "(350 reviews)",
  score: "4.7",
  description: `
Wat Phnom is a historic Buddhist temple situated on a small hill in the center of Phnom Penh. It is closely connected to the city's founding legend and offers visitors an opportunity to experience Cambodian religious traditions.

Day 1: Visiting Wat Phnom
Morning:
- Arrive at Wat Phnom and walk up the stairs to the hilltop temple.
- Explore the beautiful Buddhist architecture and religious decorations.
- Learn about the legend of Lady Penh and the origins of Phnom Penh.

Afternoon:
- Enjoy the peaceful surroundings and observe local religious practices.
- Explore the gardens and surrounding historical monuments.
- Take photographs of the temple and nearby city scenery.

Safety: Wear comfortable shoes, dress modestly, and be careful on the stairs.
`
},
{
  id: 41,
  title: "Central Market",
  location: "Phnom Penh",
  booked: "1,000+",
  price: 40,
  duration: "1 Day",
  image: "https://img.harbor-property.com/bkcontent/2024/05/17/134900011.jpg",
  review: "(500 reviews)",
  score: "4.6",
  description: `
Central Market, also known as Phsar Thmey, is one of Phnom Penh's most recognizable landmarks. Its impressive Art Deco architecture and large yellow dome make it a popular destination for shopping and sightseeing.

Day 1: Shopping and Exploring Central Market
Morning:
- Arrive at Central Market and admire its unique architectural design.
- Explore the market's different sections and colorful shopping stalls.
- Browse local souvenirs, clothing, jewelry, and handicrafts.

Afternoon:
- Try some traditional Cambodian snacks and local refreshments.
- Shop for gifts and handmade products.
- Take photographs of the market's impressive central dome.

Safety: Keep your valuables secure, check prices before purchasing, and be aware of crowded areas.
`
},
{
  id: 42,
  title: "Tuol Sleng Genocide Museum",
  location: "Phnom Penh",
  booked: "550+",
  price: 40,
  duration: "1 Day",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTihAhCD18VqHE5YZwxx7CUkwUANypm6vM9gcKiKNP8yENXHj8QogpHUqmb&s=10",
  review: "(270 reviews)",
  score: "4.8",
  description: `
Tuol Sleng Genocide Museum is a historical memorial site that documents the tragic history of Cambodia under the Khmer Rouge regime. Formerly known as Security Prison 21 (S-21), it preserves important historical evidence and memories of the victims.

Day 1: Learning About Cambodia's History
Morning:
- Arrive at the museum and learn about its history.
- Explore the preserved classrooms and historical buildings.
- View photographs, documents, and personal stories of the victims.

Afternoon:
- Visit the museum's exhibitions to understand the impact of the Khmer Rouge regime.
- Reflect on Cambodia's history and the importance of remembering the past.
- Spend time at the memorial areas to pay respect to the victims.

Safety: This is a memorial site. Maintain respectful behavior, follow museum guidelines, and be mindful that some exhibits may be emotionally difficult.
`
},
{
  id: 43,
  title: "Choeung Ek Genocidal Center",
  location: "Phnom Penh",
  booked: "450+",
  price: 50,
  duration: "1 Day",
  image: "https://whc.unesco.org/uploads/thumbs/site_1748_0012-1200-630-20250616145242-q70.webp",
  review: "(240 reviews)",
  score: "4.8",
  description: `
Choeung Ek Genocidal Center is an important memorial site located outside central Phnom Penh. It preserves the memory of victims who suffered during the Khmer Rouge regime and provides historical education about Cambodia's tragic past.

Day 1: Remembering Cambodia's History
Morning:
- Travel from Phnom Penh city center to Choeung Ek.
- Arrive at the memorial site and visit the memorial stupa.
- Explore the outdoor historical exhibits and memorial areas.

Afternoon:
- Learn about the historical events through the available audio guide.
- Walk through the memorial grounds and observe the preserved historical sites.
- Take time to reflect and pay respect to the victims.

Safety: Maintain silence and respectful behavior, follow designated walking paths, and avoid disturbing memorial objects.
`
},
{
  id: 44,
  title: "Sisowath Quay / Riverside",
  location: "Phnom Penh",
  booked: "1,200+",
  price: 60,
  duration: "1 Day",
  image: "https://thumbs.dreamstime.com/b/busy-boulevard-sisowath-quay-along-phnom-penh-s-popular-riverside-area-cambodia-december-rd-alongside-tonle-sap-river-272947819.jpg",
  review: "(520 reviews)",
  score: "4.7",
  description: `
Sisowath Quay, commonly known as Phnom Penh Riverside, is a popular waterfront destination along the Tonle Sap and Mekong Rivers. It offers beautiful river views, relaxing walking paths, restaurants, and lively local activities.

Day 1: Relaxing at Phnom Penh Riverside
Morning:
- Arrive at Sisowath Quay and enjoy the beautiful river scenery.
- Walk along the waterfront promenade.
- Observe local activities and traditional river life.

Afternoon:
- Enjoy Cambodian food at nearby restaurants and cafes.
- Visit nearby shops and cultural attractions.
- Relax and take photographs of the riverside scenery.

Evening:
- Watch the sunset over the river.
- Enjoy the lively evening atmosphere and explore nearby restaurants.

Safety: Keep personal belongings secure, stay away from the river's edge, and use pedestrian crossings when walking near traffic.
`
},
{
  id: 45,
  title: "Koh Pich",
  location: "Phnom Penh",
  booked: "900+",
  price: 80,
  duration: "1 Day",
  image: "https://img.harbor-property.com/bkcontent/2023/10/20/105800001.jpg",
  review: "(310 reviews)",
  score: "4.6",
  description: `
Koh Pich, also known as Diamond Island, is a popular urban destination in Phnom Penh. It is known for its modern buildings, entertainment venues, restaurants, shopping areas, and open spaces.

Day 1: Exploring Diamond Island
Morning:
- Travel to Koh Pich and explore its modern urban surroundings.
- Walk around the island and admire its contemporary architecture.
- Visit nearby cafes and enjoy local refreshments.

Afternoon:
- Explore shopping and entertainment areas.
- Enjoy lunch at one of the island's restaurants.
- Visit public spaces and take photographs of the city scenery.

Evening:
- Enjoy the relaxing evening atmosphere.
- Explore nearby restaurants and entertainment venues.

Safety: Stay aware of traffic, keep personal belongings secure, and check opening hours of entertainment venues before visiting.
`
},
{
    id: 46,
    title: "Kirirom National Park",
    location: "Kampong Speu",
    booked: "1,200+",
    price: 100,
    duration: "1 Day",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMll7fgkP4RnS0SERcx9Ds6E9m4H7v3q70oq-QuXhCUbgywr7p6Vf7B4k0&s=10",
    review: "(320 reviews)",
    score: "4.8",
    description: `
Kirirom National Park is a beautiful natural destination in Kampong Speu Province, famous for its cool climate, pine forests, mountain scenery, and peaceful atmosphere. It is an ideal place for nature lovers and outdoor adventures.

Day 1: Exploring Kirirom National Park
Morning:
- Depart from Phnom Penh toward Kirirom National Park.
- Enjoy scenic countryside and mountain views along the way.
- Explore the beautiful pine forest and fresh mountain air.

Afternoon:
- Walk along the natural trails and enjoy the surrounding scenery.
- Visit nearby waterfalls and scenic viewpoints.
- Enjoy a picnic surrounded by nature.

Evening:
- Relax at a nearby resort or return to Phnom Penh.

Safety: Wear comfortable shoes, bring drinking water, follow marked trails, and avoid littering.
`
  },
  {
    id: 47,
    title: "Chambok Community-Based Ecotourism",
    location: "Kampong Speu",
    booked: "750+",
    price: 105,
    duration: "1 Day",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/aa/cb/90/photo1jpg.jpg?w=1200&h=-1&s=1",
    review: "(280 reviews)",
    score: "4.7",
    description: `
Chambok Community-Based Ecotourism is a nature destination managed by the local community near Kirirom National Park. It offers beautiful forests, waterfalls, mountain scenery, and opportunities to experience traditional Cambodian rural life.

Day 1: Nature and Community Adventure
Morning:
- Travel to Chambok Ecotourism Site.
- Explore the local community and learn about its tourism activities.
- Enjoy a guided walk through the beautiful forest.

Afternoon:
- Visit Chambok Waterfall and enjoy the natural scenery.
- Experience local transportation activities such as ox-cart rides, where available.
- Explore the surrounding greenery and nearby bat cave with a local guide.

Evening:
- Enjoy traditional Cambodian food and relax before returning.

Safety: Follow local guides, wear suitable hiking shoes, bring insect repellent, and avoid swimming in unsafe water.
`
  },
  {
    id: 48,
    title: "Chreav Waterfall",
    location: "Kampong Speu",
    booked: "600+",
    price: 110,
    duration: "1 Day",
    image: "https://file.cata.org.kh/getfile/cta_images/aaoHkySnBlNQQJRYIQxpYwOHfrII3CoLVyIDq1OM.jpg",
    review: "(320 reviews)",
    score: "4.6",
    description: `
Chreav Waterfall is a natural attraction in the mountainous area of Kampong Speu. It features multiple levels of flowing water, rocky landscapes, and green forests, making it a wonderful destination for outdoor activities and relaxation.

Day 1: Waterfall Adventure
Morning:
- Depart for Chreav Waterfall in Trapeang Chour commune.
- Enjoy the beautiful mountain and countryside scenery.
- Explore the surrounding forest and natural trails.

Afternoon:
- Discover the different levels of the waterfall.
- Relax beside the flowing water and enjoy the fresh atmosphere.
- Take photographs of the beautiful natural landscape.

Evening:
- Enjoy a picnic with friends or family.
- Return home before dark.

Safety: Wear non-slip footwear, avoid slippery rocks, and swim only in safe and calm areas.
`
  },
  {
    id: 49,
    title: "Mong Reththy Sen Chey Agri-Tourism",
    location: "Kampong Speu",
    booked: "850+",
    price: 120,
    duration: "1 Day",
    image: "https://propertyarea.asia/wp-content/uploads/2023/08/3-45.jpg",
    review: "(300 reviews)",
    score: "4.6",
    description: `
Mong Reththy Sen Chey Agri-Tourism is a countryside destination in Kampong Speu Province, offering agricultural landscapes, plantation scenery, family activities, and opportunities to experience rural Cambodia.

Day 1: Agricultural and Nature Experience
Morning:
- Travel to Mong Reththy Sen Chey Agri-Tourism.
- Explore the beautiful countryside and plantation surroundings.
- Enjoy the fresh air and peaceful natural environment.

Afternoon:
- Discover the agricultural activities and local attractions.
- Enjoy available outdoor recreational activities.
- Visit the food and refreshment areas.

Evening:
- Relax and take photographs of the surrounding scenery.
- Return to your accommodation.

Safety: Follow the site's instructions, stay within visitor areas, and check activity availability before visiting.
`
  },
  {
    id: 50,
    title: "Kampong Speu Water Park",
    location: "Chbar Mon, Kampong Speu",
    booked: "1,000+",
    price: 50,
    duration: "1 Day",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOMRuAV5ZPw1mRljpUZk-P8yBQ0JbIZVwRUrSGmJQpP7rdefCfM8v3QBZO&s=10",
    review: "(350 reviews)",
    score: "4.5",
    description: `
Kampong Speu Water Park is a family-friendly recreational destination located in Chbar Mon. It offers swimming and water-based entertainment, making it a suitable place for families and groups of friends to spend a relaxing day.

Day 1: Fun and Relaxation
Morning:
- Arrive at Kampong Speu Water Park.
- Explore the swimming and recreational areas.
- Enjoy the available water activities.

Afternoon:
- Spend time swimming and relaxing with friends or family.
- Enjoy snacks and refreshments.
- Take photographs and enjoy the recreational atmosphere.

Evening:
- Change clothes and prepare to leave.
- Return home after an enjoyable day.

Safety: Follow swimming pool rules, supervise children, use appropriate swimming equipment, and avoid swimming when feeling unwell.
`
  },
  {
    id: 51,
    title: "Okorki Waterfall",
    location: "Traeng Trayueng, Kampong Speu",
    booked: "500+",
    price: 130,
    duration: "1 Day",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs9YEzkcM_c0iQnhUhRtVSYSeya3QOlYb0t7-nskt0fJuyxq_RWpuS8jg&s=10",
    review: "(250 reviews)",
    score: "4.5",
    description: `
Okorki Waterfall is a natural attraction in Traeng Trayueng, Kampong Speu Province. Surrounded by greenery and natural landscapes, it offers visitors a peaceful environment for enjoying the beauty of nature.

Day 1: Discovering Okorki Waterfall
Morning:
- Travel to Okorki Waterfall.
- Enjoy the scenic countryside views along the way.
- Explore the natural surroundings and forest areas.

Afternoon:
- Visit the waterfall and admire its flowing water.
- Relax near the natural pools where conditions are safe.
- Take photographs of the beautiful scenery.

Evening:
- Enjoy a short break with friends or family.
- Return home before dark.

Safety: Be careful around wet rocks, check water conditions before swimming, and bring extra clothes.
`
  },
  {
    id: 52,
    title: "Chon Los Waterfall",
    location: "Trapeang Chour, Kampong Speu",
    booked: "400+",
    price: 120,
    duration: "1 Day",
    image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/17/0e/db/82.jpg",
    review: "(180 reviews)",
    score: "4.7",
    description: `
Chon Los Waterfall is a scenic natural destination in the Aoral area of Kampong Speu Province. It is surrounded by forest and mountainous landscapes, making it an attractive destination for hiking, nature exploration, and photography.

Day 1: Forest Hiking and Waterfall Exploration
Morning:
- Depart for Chon Los Waterfall.
- Enjoy the beautiful mountain scenery during the journey.
- Begin exploring the natural forest trails with local guidance.

Afternoon:
- Discover the waterfall and surrounding natural landscapes.
- Enjoy photography and peaceful moments in nature.
- Relax and appreciate the fresh mountain atmosphere.

Evening:
- Prepare for the return journey.
- Travel back before dark.

Safety: Arrange local guidance, wear proper hiking shoes, bring sufficient water, and avoid visiting during dangerous weather conditions.
`
  },
  {
    id: 53,
    title: "Noreak Borei Museum",
    location: "Kampong Speu",
    booked: "350+",
    price: 120,
    duration: "1 Day",
    image: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QYg6GHwdmsXgvxarOfVCIo3jkVLO9_3tThJJaHYz1x_Xci1NQxSaUEj7OuQFSBla9rriMGoRCL94Uh5lC9zTCKkAGw2mz_E2bu7ah6aNQULef_dLMP-3w5PzSHwhoe8d3xrh8n=s1360-w1360-h1020-rw",
    review: "(150 reviews)",
    score: "4.5",
    description: `
Noreak Borei Museum is a cultural attraction in Kampong Speu Province. It provides visitors with opportunities to discover Cambodian cultural heritage, Buddhist artifacts, historical objects, and traditional artistic displays.

Day 1: Cultural and Historical Discovery
Morning:
- Travel to Noreak Borei Museum.
- Explore the museum's surroundings and architectural features.
- Discover the displayed cultural and religious artifacts.

Afternoon:
- Learn about Cambodian history and cultural traditions.
- Observe the traditional sculptures and artwork.
- Take photographs in permitted areas.

Evening:
- Explore nearby countryside attractions.
- Return home after the visit.

Safety: Respect cultural and religious objects, follow museum guidelines, and avoid touching displayed artifacts.
`
  },
  {
    id: 54,
    title: "Phum Domnak Domrey Resort",
    location: "Traeng Trayueng, Kampong Speu",
    booked: "550+",
    price: 120,
    duration: "1 Day",
    image: "https://www.cambodiahotelassociation.com.kh/wp-content/uploads/2026/01/domnakdomreyresort-pool-1024x640.jpg",
    review: "(200 reviews)",
    score: "4.6",
    description: `
Phum Domnak Domrey Resort is a recreational destination in Kampong Speu Province, located near the Kirirom area. It offers a relaxing countryside atmosphere surrounded by natural scenery and outdoor recreational facilities.

Day 1: Resort Relaxation and Outdoor Activities
Morning:
- Depart for Phum Domnak Domrey Resort.
- Enjoy the countryside scenery along the journey.
- Arrive at the resort and explore its facilities.

Afternoon:
- Enjoy available recreational activities.
- Relax in the natural surroundings.
- Have lunch and spend quality time with friends or family.

Evening:
- Enjoy the peaceful resort atmosphere.
- Take photographs and prepare for the return journey.

Safety: Follow resort regulations, supervise children during outdoor activities, and check activity fees and availability before visiting.
`
  }
];
export default tours;
    
