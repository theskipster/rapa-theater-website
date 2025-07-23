// Simplified Event Details Page Code for Wix Studio
// Copy this code into your event details page's code panel

$w.onReady(function () {
    // Get URL parameters to identify the current event
    const url = wixLocation.url;
    const eventId = getEventIdFromUrl(url);

    if (eventId) {
        loadEventAndProduction(eventId);
    }
});

function getEventIdFromUrl(url) {
    // Extract event ID from URL - adjust based on your URL structure
    const pathParts = url.split('/');
    return pathParts[pathParts.length - 1];
}

async function loadEventAndProduction(eventId) {
    try {
        // Query production linked to this event
        const results = await wixData.query("rapa-productions")
            .eq("event", eventId)
            .include("castMembers")
            .find();

        if (results.items.length > 0) {
            const production = results.items[0];

            // Display production info
            updateProductionDisplay(production);

            // Load cast if available
            if (production.castMembers && production.castMembers.length > 0) {
                loadCastMembers(production.castMembers);
            }
        }
    } catch (error) {
        console.error("Error loading production:", error);
    }
}

function updateProductionDisplay(production) {
    // Update production information
    if ($w('#productionTitle')) {
        $w('#productionTitle').text = production.title || '';
    }

    if ($w('#playwright') && production.playwright) {
        $w('#playwright').text = `by ${production.playwright}`;
    }

    if ($w('#director') && production.director) {
        $w('#director').text = `Directed by ${production.director}`;
    }

    if ($w('#genre') && production.genre) {
        $w('#genre').text = production.genre;
    }

    if ($w('#description') && production.description) {
        $w('#description').html = production.description;
    }

    if ($w('#posterImage') && production.posterImage) {
        $w('#posterImage').src = production.posterImage;
    }
}

async function loadCastMembers(castMemberIds) {
    try {
        // Query cast members
        const castResults = await wixData.query("rapa-cast-members")
            .hasSome("_id", castMemberIds)
            .include("member")
            .find();

        // Prepare data for repeater
        const castData = castResults.items.map(actor => ({
            _id: actor._id,
            actorName: actor.actorName || 'Actor Name',
            bio: actor.bio || '<p>Biography coming soon...</p>',
            headshot: actor.headshot || 'https://static.wixstatic.com/media/placeholder.jpg',
            specialties: Array.isArray(actor.specialties) ?
                actor.specialties.join(', ') :
                (actor.specialties || ''),
            memberName: actor.member?.name || actor.actorName
        }));

        // Setup cast repeater
        if ($w('#castRepeater')) {
            $w('#castRepeater').data = castData;
            $w('#castRepeater').onItemReady(($item, itemData) => {
                setupCastItem($item, itemData);
            });
        }

    } catch (error) {
        console.error("Error loading cast:", error);
    }
}

function setupCastItem($item, itemData) {
    // Set actor name
    if ($item('#actorName')) {
        $item('#actorName').text = itemData.actorName;
    }

    // Set actor image
    if ($item('#actorImage')) {
        $item('#actorImage').src = itemData.headshot;
        $item('#actorImage').alt = `${itemData.actorName} photo`;
    }

    // Set actor bio
    if ($item('#actorBio')) {
        $item('#actorBio').html = itemData.bio;
    }

    // Set specialties
    if ($item('#actorSpecialties') && itemData.specialties) {
        $item('#actorSpecialties').text = itemData.specialties;
    }

    // Add expand/collapse functionality
    if ($item('#expandBioButton')) {
        $item('#expandBioButton').onClick(() => {
            toggleBio($item, itemData);
        });
    }
}

function toggleBio($item, itemData) {
    const bioElement = $item('#actorBio');
    const button = $item('#expandBioButton');

    if (bioElement.html.length > 200) {
        const shortBio = itemData.bio.substring(0, 150) + '...';
        bioElement.html = shortBio;
        button.label = 'Read More';
    } else {
        bioElement.html = itemData.bio;
        button.label = 'Show Less';
    }
}

// Search functionality
export function filterCast_change(event) {
    const searchValue = event.target.value.toLowerCase();

    if ($w('#castRepeater').data) {
        const filtered = $w('#castRepeater').data.filter(actor =>
            actor.actorName.toLowerCase().includes(searchValue) ||
            actor.specialties.toLowerCase().includes(searchValue)
        );
        $w('#castRepeater').data = filtered;
    }
}
