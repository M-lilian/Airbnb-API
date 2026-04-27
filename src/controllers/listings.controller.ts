import { Request, Response } from "express";
import { listings, Listing } from "../models/listing.model";

// GET /listings - Get all listings
export const getAllListings = (req: Request, res: Response): void => {
  res.json(listings);
};

// GET /listings/:id - Get a single listing by ID
export const getListingById = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const listing = listings.find(l => l.id === id);

  if (!listing) {
    res.status(404).json({ error: "Listing not found" });
    return;
  }

  res.json(listing);
};

// POST /listings - Create a new listing
export const createListing = (req: Request, res: Response): void => {
  const { 
    title, 
    description, 
    location, 
    pricePerNight, 
    guests, 
    type, 
    amenities, 
    rating, 
    host 
  } = req.body;

  // Validate required fields
  if (!title || !description || !location || !pricePerNight || 
      !guests || !type || !amenities || !host) {
    res.status(400).json({ 
      error: "Missing required fields",
      required: ["title", "description", "location", "pricePerNight", 
                "guests", "type", "amenities", "host"]
    });
    return;
  }

  // Validate type
  const validTypes = ["apartment", "house", "villa", "cabin"];
  if (!validTypes.includes(type)) {
    res.status(400).json({ 
      error: "Invalid type. Must be 'apartment', 'house', 'villa', or 'cabin'" 
    });
    return;
  }

  // Validate amenities is an array
  if (!Array.isArray(amenities)) {
    res.status(400).json({ 
      error: "Amenities must be an array" 
    });
    return;
  }

  // Generate new ID
  const newId = listings.length > 0 ? Math.max(...listings.map(l => l.id)) + 1 : 1;

  const newListing: Listing = {
    id: newId,
    title,
    description,
    location,
    pricePerNight,
    guests,
    type,
    amenities,
    rating,
    host
  };

  listings.push(newListing);
  res.status(201).json(newListing);
};

// PUT /listings/:id - Update an existing listing
export const updateListing = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const listingIndex = listings.findIndex(l => l.id === id);

  if (listingIndex === -1) {
    res.status(404).json({ error: "Listing not found" });
    return;
  }

  const { 
    title, 
    description, 
    location, 
    pricePerNight, 
    guests, 
    type, 
    amenities, 
    rating, 
    host 
  } = req.body;

  // Validate type if provided
  if (type) {
    const validTypes = ["apartment", "house", "villa", "cabin"];
    if (!validTypes.includes(type)) {
      res.status(400).json({ 
        error: "Invalid type. Must be 'apartment', 'house', 'villa', or 'cabin'" 
      });
      return;
    }
  }

  // Validate amenities if provided
  if (amenities && !Array.isArray(amenities)) {
    res.status(400).json({ 
      error: "Amenities must be an array" 
    });
    return;
  }

  // Update listing with provided fields
  listings[listingIndex] = {
    ...listings[listingIndex],
    ...(title && { title }),
    ...(description && { description }),
    ...(location && { location }),
    ...(pricePerNight && { pricePerNight }),
    ...(guests && { guests }),
    ...(type && { type }),
    ...(amenities && { amenities }),
    ...(rating !== undefined && { rating }),
    ...(host && { host })
  };

  res.json(listings[listingIndex]);
};

// DELETE /listings/:id - Delete a listing
export const deleteListing = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const listingIndex = listings.findIndex(l => l.id === id);

  if (listingIndex === -1) {
    res.status(404).json({ error: "Listing not found" });
    return;
  }

  const deletedListing = listings.splice(listingIndex, 1)[0];
  res.json({ 
    message: "Listing deleted successfully",
    listing: deletedListing 
  });
};