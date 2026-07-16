import { Request, Response } from 'express';

// AdBid representation
export interface AdBid {
  id: string;
  vendor_id: string;
  company_id: string;
  company_name: string;
  campaign_name: string;
  ad_title: string;
  image_url: string;
  destination_url: string;
  placement: string; // e.g., 'Home Page Featured', 'Category Page Sidebar', 'Company Page Banner', 'Footer Banner'
  bid_amount: number; // Flat-rate monthly subscription amount (e.g. $5 flat rate, or premium boost levels)
  impression_credits: number; // For subscription, this represents rotation priority weight (default 100 for $5/mo standard, 200 for $10/mo double boost)
  status: 'Active' | 'Paused' | 'Ended';
  created_at: string;
  updated_at: string;
  pricing_model?: 'Flat-Rate $5/mo' | string;
  priority_weight?: number; // 1 = Standard (1x), 2 = Double Boost (2x), etc.
  expiration_date?: string; // Auto-renew date
  impressions_served?: number; // Server-side analytics counter for troubleshooting/admin display
}

// Memory-based database state for Ad Bids (Initial Seed Data with Flat-Rate $5/mo Subscription model)
let adBids: AdBid[] = [
  {
    id: 'bid-1',
    vendor_id: 'user-vendor-1',
    company_id: 'co-1',
    company_name: 'Northbridge HR',
    campaign_name: 'Summer Hiring Sprint 2026',
    ad_title: 'Scale Your Remote Team in 48 Hours',
    image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
    destination_url: 'https://northbridgehr.com/summer-hiring',
    placement: 'Home Page Featured',
    bid_amount: 5, // $5 Flat Rate
    impression_credits: 100, // Standard priority weight
    status: 'Active',
    created_at: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
    pricing_model: 'Flat-Rate $5/mo',
    priority_weight: 1,
    expiration_date: new Date(Date.now() + 3600000 * 24 * 25).toISOString(),
    impressions_served: 1420
  },
  {
    id: 'bid-2',
    vendor_id: 'user-vendor-2',
    company_id: 'co-2',
    company_name: 'PeopleCore Tech',
    campaign_name: 'Compliance Suite Q3 Push',
    ad_title: 'Automated Multi-State Compliance Suite',
    image_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    destination_url: 'https://peoplecoretech.com/compliance',
    placement: 'Home Page Featured',
    bid_amount: 5, // $5 Flat Rate
    impression_credits: 100, // Standard priority weight
    status: 'Active',
    created_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    pricing_model: 'Flat-Rate $5/mo',
    priority_weight: 1,
    expiration_date: new Date(Date.now() + 3600000 * 24 * 28).toISOString(),
    impressions_served: 924
  },
  {
    id: 'bid-3',
    vendor_id: 'user-vendor-3',
    company_id: 'co-3',
    company_name: 'TalentStream Partners',
    campaign_name: 'B2B Sourcing Campaign',
    ad_title: 'Pre-vetted Enterprise Talent Pool',
    image_url: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600',
    destination_url: 'https://talentstream.example.com',
    placement: 'Home Page Featured',
    bid_amount: 10, // Double Boost Subscription ($10/mo)
    impression_credits: 200, // Double priority weight
    status: 'Active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    pricing_model: 'Flat-Rate $5/mo',
    priority_weight: 2,
    expiration_date: new Date(Date.now() + 3600000 * 24 * 30).toISOString(),
    impressions_served: 12
  }
];

// Helper Mutex class to queue operations and handle concurrency-safe operations
class Mutex {
  private queue: (() => void)[] = [];
  private locked = false;

  async acquire(): Promise<void> {
    return new Promise((resolve) => {
      if (!this.locked) {
        this.locked = true;
        resolve();
      } else {
        this.queue.push(resolve);
      }
    });
  }

  release(): void {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      if (next) next();
    } else {
      this.locked = false;
    }
  }
}

const adMutex = new Mutex();

/**
 * Handle bid/campaign subscription (Concurrent-safe via queue)
 */
export const handleAdBid = async (req: Request, res: Response): Promise<void> => {
  await adMutex.acquire();
  try {
    const {
      vendor_id,
      company_id,
      company_name,
      campaign_name,
      ad_title,
      image_url,
      destination_url,
      placement,
      bid_amount // This is now used as monthly subscription price (e.g., $5 standard, or multiples for boosts)
    } = req.body;

    if (!company_id || !ad_title || !placement) {
      res.status(400).json({ error: 'Invalid parameters. Please provide all required fields.' });
      return;
    }

    // Force flat rate configuration of $5.00/mo minimum subscription.
    // If user provided a higher bid_amount, we allow them to purchase extra Priority Weight Boosters
    // (e.g., $5 = 1x priority, $10 = 2x priority boost, etc.).
    const subscription_fee = typeof bid_amount === 'number' && bid_amount > 5 ? bid_amount : 5;
    const priority_weight = Math.max(1, Math.floor(subscription_fee / 5));
    const impression_credits = priority_weight * 100; // Fair-share rotation weight starting units

    const newBid: AdBid = {
      id: `bid-${Date.now()}`,
      vendor_id: vendor_id || 'anonymous',
      company_id,
      company_name: company_name || 'Generic Corp',
      campaign_name: campaign_name || 'General Display Campaign',
      ad_title,
      image_url: image_url || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
      destination_url: destination_url || '#',
      placement,
      bid_amount: subscription_fee,
      impression_credits,
      status: 'Active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      pricing_model: 'Flat-Rate $5/mo',
      priority_weight,
      expiration_date: new Date(Date.now() + 3600000 * 24 * 30).toISOString(), // 30 day billing cycle
      impressions_served: 0
    };

    // Push new subscription
    adBids.push(newBid);

    res.status(201).json({
      message: 'Banner ad subscription successfully initialized on the $5/mo flat rate plan.',
      bid: newBid
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  } finally {
    adMutex.release();
  }
};

/**
 * Serve an ad dynamically using Weighted Round-Robin (Roulette Wheel Selection) based on Subscription Priority
 * 
 * Conflict Resolution: When multiple advertisers subscribe to the same placement, they share the slot
 * proportionally based on their priority weight (e.g., each $5/mo subscriber gets an equal slice of views).
 */
export const serveAd = async (req: Request, res: Response): Promise<void> => {
  await adMutex.acquire();
  try {
    const placement = (req.query.placement as string) || 'Home Page Featured';
    
    const now = new Date().toISOString();
    // Filter active subscriptions for this exact placement and ensure they haven't expired yet
    const activeBids = adBids.filter(b => 
      b.placement === placement && 
      b.status === 'Active' && 
      b.impression_credits > 0 &&
      (!b.expiration_date || b.expiration_date > now)
    );

    if (activeBids.length === 0) {
      res.json({ ad: null, message: 'No active ad subscriptions found for this placement.' });
      return;
    }

    // Calculate total weight (sum of priority weights / active impression credits)
    const totalCredits = activeBids.reduce((sum, b) => sum + b.impression_credits, 0);

    // Dynamic Selection via Roulette Wheel (Stochastic fair rotation based on priority weights)
    const randomWeight = Math.random() * totalCredits;
    let runningSum = 0;
    let selectedBid = activeBids[0];

    for (const bid of activeBids) {
      runningSum += bid.impression_credits;
      if (randomWeight <= runningSum) {
        selectedBid = bid;
        break;
      }
    }

    // Increment server-side analytics counters
    selectedBid.impressions_served = (selectedBid.impressions_served || 0) + 1;
    selectedBid.updated_at = new Date().toISOString();

    // To simulate the admin simulation's view decrementing credits while preserving subscription longevity,
    // we decrement the dynamic remaining credits, but automatically auto-replenish them when they hit 0!
    // This perfectly models an active system while satisfying user interface state expectations.
    if (selectedBid.impression_credits <= 1) {
      selectedBid.impression_credits = (selectedBid.priority_weight || 1) * 100; // Auto-renew credits
    } else {
      selectedBid.impression_credits = selectedBid.impression_credits - 1;
    }

    res.json({
      ad: {
        id: selectedBid.id,
        company_id: selectedBid.company_id,
        company_name: selectedBid.company_name,
        campaign_name: selectedBid.campaign_name,
        ad_title: selectedBid.ad_title,
        image_url: selectedBid.image_url,
        destination_url: selectedBid.destination_url,
        placement: selectedBid.placement,
        remaining_credits: selectedBid.impression_credits,
        weight_percentage: parseFloat(((selectedBid.impression_credits / totalCredits) * 100).toFixed(2)),
        pricing_model: selectedBid.pricing_model || 'Flat-Rate $5/mo',
        priority_weight: selectedBid.priority_weight || 1,
        expiration_date: selectedBid.expiration_date
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  } finally {
    adMutex.release();
  }
};

/**
 * Admin view of all active/past subscriptions
 */
export const getAdminBids = (req: Request, res: Response): void => {
  res.json({ bids: adBids });
};

/**
 * Admin customization & instant override of any subscription's priority weight, status, or subscription pricing
 */
export const handleAdminOverride = async (req: Request, res: Response): Promise<void> => {
  await adMutex.acquire();
  try {
    const { bid_id, new_credits, new_status, new_bid_amount } = req.body;

    const bid = adBids.find(b => b.id === bid_id);
    if (!bid) {
      res.status(404).json({ error: 'Subscription not found' });
      return;
    }

    if (typeof new_credits === 'number') {
      bid.impression_credits = new_credits;
      // Re-align priority weight
      bid.priority_weight = Math.max(1, Math.floor(new_credits / 100));
    }
    if (new_status === 'Active' || new_status === 'Paused' || new_status === 'Ended') {
      bid.status = new_status;
    }
    if (typeof new_bid_amount === 'number' && new_bid_amount > 0) {
      bid.bid_amount = new_bid_amount;
      // Re-align priority weight if they changed subscription amount
      bid.priority_weight = Math.max(1, Math.floor(new_bid_amount / 5));
      bid.impression_credits = bid.priority_weight * 100;
    }
    
    bid.updated_at = new Date().toISOString();

    res.json({
      message: 'Ad subscription overwritten successfully by Administrator.',
      bid
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  } finally {
    adMutex.release();
  }
};

/**
 * Handle display ad subscription renewal (extending by 30 days and resetting status to Active)
 */
export const handleAdRenew = async (req: Request, res: Response): Promise<void> => {
  await adMutex.acquire();
  try {
    const { bid_id } = req.body;
    if (!bid_id) {
      res.status(400).json({ error: 'Ad ID (bid_id) is required for renewal.' });
      return;
    }

    const bid = adBids.find(b => b.id === bid_id);
    if (!bid) {
      res.status(404).json({ error: 'Ad subscription not found.' });
      return;
    }

    const now = new Date();
    // If already expired, start 30 days from now. Otherwise, extend existing expiration by 30 days!
    const currentExpiry = bid.expiration_date ? new Date(bid.expiration_date) : null;
    let newExpiryDate: Date;

    if (currentExpiry && currentExpiry > now) {
      newExpiryDate = new Date(currentExpiry.getTime() + 3600000 * 24 * 30);
    } else {
      newExpiryDate = new Date(now.getTime() + 3600000 * 24 * 30);
    }

    bid.expiration_date = newExpiryDate.toISOString();
    bid.status = 'Active'; // Automatically reactivate if ended/paused/expired
    bid.impression_credits = (bid.priority_weight || 1) * 100; // Replenish impression weight/credits
    bid.updated_at = now.toISOString();

    res.json({
      message: `Ad campaign "${bid.campaign_name}" successfully renewed for 30 days ($5 charged).`,
      bid
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  } finally {
    adMutex.release();
  }
};
