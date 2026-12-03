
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
        score: "4.8",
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
    }
];