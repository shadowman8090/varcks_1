export function generateAIResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();
  
  // Landing page requests
  if (lowerMessage.includes('landing') || lowerMessage.includes('homepage')) {
    return {
      response: "I'll create a modern landing page for you. I'm updating the preview with a clean hero section, compelling features, and strong call-to-action.",
      previewUpdate: {
        title: "Revolutionary Platform",
        subtitle: "Transform your business with our cutting-edge solution",
        layout: "hero"
      }
    };
  }
  
  // E-commerce requests
  if (lowerMessage.includes('ecommerce') || lowerMessage.includes('shop') || lowerMessage.includes('store')) {
    return {
      response: "Creating an e-commerce interface with product showcases and shopping features. Check the preview for the updated design.",
      previewUpdate: {
        title: "Premium Store",
        subtitle: "Discover amazing products at unbeatable prices",
        features: [
          { title: "Free Shipping", description: "On orders over $50" },
          { title: "Easy Returns", description: "30-day return policy" },
          { title: "Secure Checkout", description: "SSL encrypted payments" }
        ]
      }
    };
  }
  
  // Dark theme requests
  if (lowerMessage.includes('dark') || lowerMessage.includes('night')) {
    return {
      response: "Switching to a dark theme for better visual appeal and reduced eye strain. The preview now shows the dark variant.",
      previewUpdate: {
        theme: "dark"
      }
    };
  }
  
  // Colorful theme requests
  if (lowerMessage.includes('colorful') || lowerMessage.includes('bright') || lowerMessage.includes('vibrant')) {
    return {
      response: "Adding vibrant colors and modern gradients to make the design more engaging and eye-catching.",
      previewUpdate: {
        theme: "colorful"
      }
    };
  }
  
  // Card layout requests
  if (lowerMessage.includes('card') || lowerMessage.includes('grid')) {
    return {
      response: "Restructuring the layout to use cards for better content organization and visual hierarchy.",
      previewUpdate: {
        layout: "cards"
      }
    };
  }
  
  // Feature updates
  if (lowerMessage.includes('feature') || lowerMessage.includes('benefit')) {
    return {
      response: "I'm highlighting the key features and benefits. The preview now showcases the most compelling aspects of your product.",
      previewUpdate: {
        features: [
          { title: "Advanced Analytics", description: "Real-time insights and reporting" },
          { title: "Team Collaboration", description: "Work together seamlessly" },
          { title: "Cloud Integration", description: "Access your data anywhere" }
        ]
      }
    };
  }
  
  // App/dashboard requests
  if (lowerMessage.includes('app') || lowerMessage.includes('dashboard')) {
    return {
      response: "Creating a clean dashboard interface with navigation and key metrics. The preview shows the updated app layout.",
      previewUpdate: {
        title: "Dashboard",
        subtitle: "Manage everything from one place",
        layout: "grid",
        features: [
          { title: "Real-time Data", description: "Live updates and metrics" },
          { title: "Custom Reports", description: "Generate detailed analytics" },
          { title: "User Management", description: "Control access and permissions" }
        ]
      }
    };
  }
  
  // Portfolio requests
  if (lowerMessage.includes('portfolio') || lowerMessage.includes('showcase')) {
    return {
      response: "Building a portfolio layout to showcase work and achievements. The preview displays a professional portfolio structure.",
      previewUpdate: {
        title: "Creative Portfolio",
        subtitle: "Showcasing exceptional work and creativity",
        features: [
          { title: "Project Gallery", description: "Browse through featured projects" },
          { title: "Case Studies", description: "Detailed project breakdowns" },
          { title: "Contact Form", description: "Get in touch for collaborations" }
        ]
      }
    };
  }
  
  // Generic responses
  const genericResponses = [
    "I understand your requirements. Let me implement those changes in the preview.",
    "Great idea! I'm updating the design to reflect your vision.",
    "Perfect! I'll incorporate that into the current design.",
    "Excellent suggestion. The preview will show these improvements.",
    "I'm working on that enhancement right now. Check the preview for updates."
  ];
  
  return {
    response: genericResponses[Math.floor(Math.random() * genericResponses.length)]
  };
}
