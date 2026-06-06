// server.js
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { PrismaClient } from '@prisma/client';
import upload, { uploadToMediaService } from './utils/upload.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'ujjwal_luxury_secret_key_2026';

app.use(cors());
app.use(express.json());
// Serve local uploads statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MIDDLEWARES
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// --- AUTH ROUTE ---
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password' });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});


// --- PORTFOLIO PROJECTS ROUTES ---
app.get('/api/projects', async (req, res) => {
  const { category, featured } = req.query;
  const where = {};
  
  if (category && category !== 'All') {
    where.category = category;
  }
  if (featured === 'true') {
    where.featured = true;
  }

  try {
    const projects = await prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

app.get('/api/projects/:id', async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

app.post('/api/projects', authenticateToken, upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'beforeImage', maxCount: 1 },
  { name: 'afterImage', maxCount: 1 }
]), async (req, res) => {
  try {
    const { title, description, category, area, timeline, budgetRange, featured } = req.body;
    
    // Process Images
    let imageUrls = [];
    if (req.files['images']) {
      for (const file of req.files['images']) {
        const url = await uploadToMediaService(file);
        imageUrls.push(url);
      }
    }
    
    let beforeImageUrl = null;
    if (req.files['beforeImage']) {
      beforeImageUrl = await uploadToMediaService(req.files['beforeImage'][0]);
    }

    let afterImageUrl = null;
    if (req.files['afterImage']) {
      afterImageUrl = await uploadToMediaService(req.files['afterImage'][0]);
    }

    const newProject = await prisma.project.create({
      data: {
        title,
        description,
        category,
        images: imageUrls.join(','),
        beforeImage: beforeImageUrl,
        afterImage: afterImageUrl,
        area,
        timeline,
        budgetRange,
        featured: featured === 'true'
      }
    });

    res.status(201).json(newProject);
  } catch (error) {
    console.error('Project creation error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { title, description, category, area, timeline, budgetRange, featured } = req.body;
    const projectId = parseInt(req.params.id);

    const updated = await prisma.project.update({
      where: { id: projectId },
      data: {
        title,
        description,
        category,
        area,
        timeline,
        budgetRange,
        featured: featured === true || featured === 'true'
      }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    await prisma.project.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});


// --- LEAD GENERATION AND CRM ROUTES ---

// Helper function to mock CRM Automations (WhatsApp / Email Notifications)
const runLeadAutomations = (lead) => {
  const designers = ['Ujjwal Kumar', 'Anoop Singh'];
  const assignedDesigner = designers[Math.floor(Math.random() * designers.length)];
  
  console.log(`\n=================== LEAD AUTOMATION TRIGGERED ===================`);
  console.log(`[ALERT] New Lead Received: ${lead.name} (${lead.phone})`);
  console.log(`[NOTIFICATION - WhatsApp] Sent to client (${lead.phone}): "Hello ${lead.name}, thank you for choosing Ujjwal Interior! We have received your query for ${lead.projectType}. Our representative will call you shortly."`);
  console.log(`[NOTIFICATION - Email] Sent to admin@ujjwalinterior.com: "New Lead Generated. Details: ${lead.name}, ${lead.phone}, Project: ${lead.projectType}, Est. Budget: INR ${lead.estimatedCost}."`);
  console.log(`[ASSIGNMENT - Auto] Lead successfully assigned to designer: ${assignedDesigner}`);
  console.log(`==================================================================\n`);

  return assignedDesigner;
};

app.post('/api/leads', async (req, res) => {
  try {
    const { name, email, phone, projectType, estimatedCost, notes } = req.body;
    
    if (!name || !phone || !projectType) {
      return res.status(400).json({ error: 'Name, Phone, and Project Type are required' });
    }

    // Set a baseline cost if not provided by the calculator
    const finalCost = estimatedCost ? parseFloat(estimatedCost) : 0.0;

    // Create the lead
    const newLead = await prisma.lead.create({
      data: {
        name,
        email: email || '',
        phone,
        projectType,
        estimatedCost: finalCost,
        status: 'New',
        notes: notes || '',
        assignedTo: 'Assigning...'
      }
    });

    // Run automation pipeline
    const assignedDesigner = runLeadAutomations(newLead);
    
    // Update assignment
    const updatedLead = await prisma.lead.update({
      where: { id: newLead.id },
      data: { assignedTo: assignedDesigner }
    });

    res.status(201).json(updatedLead);
  } catch (error) {
    console.error('Lead creation error:', error);
    res.status(500).json({ error: 'Failed to submit lead request' });
  }
});

app.get('/api/leads', authenticateToken, async (req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

app.put('/api/leads/:id', authenticateToken, async (req, res) => {
  try {
    const { status, notes, assignedTo } = req.body;
    const leadId = parseInt(req.params.id);

    const updated = await prisma.lead.update({
      where: { id: leadId },
      data: { status, notes, assignedTo }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

app.delete('/api/leads/:id', authenticateToken, async (req, res) => {
  try {
    await prisma.lead.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete lead' });
  }
});


// --- CONTACT REQUESTS ---
app.post('/api/contacts', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, Email and Message are required' });
    }

    const contact = await prisma.contactRequest.create({
      data: {
        name,
        email,
        phone: phone || '',
        message
      }
    });

    console.log(`\n[ALERT] Contact Form Submission from ${name}: "${message.substring(0, 50)}..."`);
    console.log(`[EMAIL] Auto-notification sent to admin@ujjwalinterior.com regarding client message.`);

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit contact request' });
  }
});

app.get('/api/contacts', authenticateToken, async (req, res) => {
  try {
    const contacts = await prisma.contactRequest.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contact requests' });
  }
});

app.put('/api/contacts/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await prisma.contactRequest.update({
      where: { id: parseInt(req.params.id) },
      data: { status }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update contact request' });
  }
});


// --- TESTIMONIALS ROUTES ---
app.get('/api/testimonials', async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

app.post('/api/testimonials', authenticateToken, async (req, res) => {
  try {
    const { clientName, companyName, review, rating, beforeAfterStory, videoUrl, imageUrl } = req.body;
    const created = await prisma.testimonial.create({
      data: { clientName, companyName, review, rating: parseInt(rating) || 5, beforeAfterStory, videoUrl, imageUrl }
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

app.delete('/api/testimonials/:id', authenticateToken, async (req, res) => {
  try {
    await prisma.testimonial.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});


// --- BLOG POSTS ROUTES ---
app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await prisma.blogPost.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
});

app.get('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await prisma.blogPost.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!blog) return res.status(404).json({ error: 'Blog post not found' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blog post' });
  }
});

app.post('/api/blogs', authenticateToken, async (req, res) => {
  try {
    const { title, excerpt, content, coverImage, author } = req.body;
    const created = await prisma.blogPost.create({
      data: { title, excerpt, content, coverImage, author }
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blog post' });
  }
});

app.delete('/api/blogs/:id', authenticateToken, async (req, res) => {
  try {
    await prisma.blogPost.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog post' });
  }
});


// --- CRM ANALYTICS ROUTE ---
app.get('/api/analytics', authenticateToken, async (req, res) => {
  try {
    const totalLeads = await prisma.lead.count();
    const totalProjects = await prisma.project.count();
    const totalReviews = await prisma.testimonial.count();
    const totalContacts = await prisma.contactRequest.count();

    // Lead Stages Breakdown
    const stages = ['New', 'Contacted', 'Proposal', 'In Progress', 'Closed Won', 'Closed Lost'];
    const pipelineData = {};
    for (const stage of stages) {
      pipelineData[stage] = await prisma.lead.count({ where: { status: stage } });
    }

    // Conversion rate calculations
    const closedWon = pipelineData['Closed Won'] || 0;
    const closedLost = pipelineData['Closed Lost'] || 0;
    const resolvedLeads = closedWon + closedLost;
    const conversionRate = resolvedLeads > 0 ? ((closedWon / resolvedLeads) * 100).toFixed(1) : '0.0';

    // Mock Visitor and Lead Tracking over past 6 months
    const visitorLeadChart = [
      { month: 'Jan', visitors: 1200, leads: 45 },
      { month: 'Feb', visitors: 1450, leads: 58 },
      { month: 'Mar', visitors: 1800, leads: 76 },
      { month: 'Apr', visitors: 2200, leads: 92 },
      { month: 'May', visitors: 2700, leads: 115 },
      { month: 'Jun', visitors: 3100, leads: 138 } // current month representation
    ];

    res.json({
      metrics: {
        totalLeads,
        totalProjects,
        totalReviews,
        totalContacts,
        conversionRate: `${conversionRate}%`
      },
      pipeline: pipelineData,
      chartData: visitorLeadChart
    });
  } catch (error) {
    console.error('Analytics aggregation error:', error);
    res.status(500).json({ error: 'Failed to load analytics' });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`Ujjwal Interior Express Server running on port ${PORT}`);
  console.log(`Admin Portal APIs connected. Local DB fallback active.`);
  console.log(`======================================================\n`);
});
