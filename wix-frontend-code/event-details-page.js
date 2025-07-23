// Event Details Page Code for Wix Studio
// This code should be added to your event details page in Wix Studio

import { data } from '@wix/sdk';
import wixWindow from 'wix-window-frontend';

$w.onReady(async function () {
    // Get the current event ID from the page URL
    const eventId = wixWindow.location.query.eventId;

    if (eventId) {
        await loadEventDetails(eventId);
    }
});

async function loadEventDetails(eventId) {
    try {
        // Query the production linked to this event
        const productionQuery = await data.items.query('rapa-productions')
            .eq('event', eventId)
            .include('castMembers')
            .find();

        if (productionQuery.items.length > 0) {
            const production = productionQuery.items[0];

            // Display production details
            displayProductionInfo(production);

            // Load and display cast members
            if (production.castMembers && production.castMembers.length > 0) {
                await loadCastMembers(production.castMembers);
            }
        }
    } catch (error) {
        console.error('Error loading event details:', error);
    }
}

function displayProductionInfo(production) {
    // Update production-specific elements
    if ($w('#productionTitle')) {
        $w('#productionTitle').text = production.title;
    }

    if ($w('#playwright') && production.playwright) {
        $w('#playwright').text = `Playwright: ${production.playwright}`;
    }

    if ($w('#director') && production.director) {
        $w('#director').text = `Director: ${production.director}`;
    }

    if ($w('#genre') && production.genre) {
        $w('#genre').text = `Genre: ${production.genre}`;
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
        // Query cast members with their member account info
        const castQuery = await data.items.query('rapa-cast-members')
            .hasSome('_id', castMemberIds)
            .include('member')
            .find();

        // Prepare cast data for the repeater
        const castData = castQuery.items.map(actor => ({
            _id: actor._id,
            actorName: actor.actorName,
            bio: actor.bio || 'No biography available',
            headshot: actor.headshot || '/images/default-headshot.jpg',
            email: actor.email,
            specialties: actor.specialties ? actor.specialties.join(', ') : '',
            memberName: actor.member ? actor.member.name : actor.actorName
        }));

        // Populate the cast repeater
        if ($w('#castRepeater')) {
            $w('#castRepeater').data = castData;
            $w('#castRepeater').onItemReady(($item, itemData) => {
                setupCastItem($item, itemData);
            });
        }

    } catch (error) {
        console.error('Error loading cast members:', error);
    }
}

function setupCastItem($item, itemData) {
    // Set actor name
    if ($item('#actorName')) {
        $item('#actorName').text = itemData.actorName;
    }

    // Set actor headshot
    if ($item('#actorImage')) {
        $item('#actorImage').src = itemData.headshot;
        $item('#actorImage').alt = `${itemData.actorName} headshot`;
    }

    // Set actor bio
    if ($item('#actorBio')) {
        $item('#actorBio').html = itemData.bio;
    }

    // Set specialties
    if ($item('#actorSpecialties') && itemData.specialties) {
        $item('#actorSpecialties').text = `Specialties: ${itemData.specialties}`;
    }

    // Optional: Add click handler for expanded bio
    if ($item('#expandBioButton')) {
        $item('#expandBioButton').onClick(() => {
            toggleBioExpansion($item, itemData);
        });
    }
}

function toggleBioExpansion($item, itemData) {
    const bioElement = $item('#actorBio');
    const button = $item('#expandBioButton');

    if (bioElement.collapsed) {
        bioElement.html = itemData.bio;
        bioElement.collapsed = false;
        button.label = 'Show Less';
    } else {
        const shortBio = itemData.bio.substring(0, 150) + '...';
        bioElement.html = shortBio;
        bioElement.collapsed = true;
        button.label = 'Read More';
    }
}

// Optional: Search/filter functionality
export function filterCast_change(event) {
    const filterValue = event.target.value.toLowerCase();
    const filteredData = $w('#castRepeater').data.filter(actor =>
        actor.actorName.toLowerCase().includes(filterValue) ||
        actor.specialties.toLowerCase().includes(filterValue)
    );
    $w('#castRepeater').data = filteredData;
}
