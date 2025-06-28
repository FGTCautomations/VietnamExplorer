// Custom email template for Supabase authentication
export const createEmailTemplate = (type: 'confirmation' | 'recovery' | 'invite', token: string, email: string) => {
  const baseUrl = process.env.SUPABASE_URL || 'https://wakwpailldteitdgxina.supabase.co';
  const appUrl = process.env.SITE_URL || 'http://localhost:5000';
  
  const confirmationUrl = type === 'confirmation' 
    ? `${baseUrl}/auth/v1/verify?token=${token}&type=signup&redirect_to=${appUrl}/login?verified=true`
    : `${baseUrl}/auth/v1/verify?token=${token}&type=${type}&redirect_to=${appUrl}/login`;

  const template = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Vietnam Travel Guide</title>
    <style>
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            line-height: 1.6; 
            color: #333;
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container { 
            max-width: 600px; 
            margin: 40px auto; 
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 40px 20px;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 600;
        }
        .header p {
            margin: 10px 0 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 40px 30px;
            text-align: center;
        }
        .content h2 {
            color: #2d3748;
            margin-bottom: 20px;
            font-size: 24px;
        }
        .content p {
            color: #4a5568;
            margin-bottom: 30px;
            font-size: 16px;
        }
        .btn {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 16px;
            margin: 20px 0;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
            transition: transform 0.2s ease;
        }
        .btn:hover {
            transform: translateY(-2px);
        }
        .features {
            background: #f7fafc;
            padding: 30px;
            margin: 30px 0;
            border-radius: 8px;
        }
        .features h3 {
            color: #2d3748;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .feature-list {
            text-align: left;
            color: #4a5568;
        }
        .feature-list li {
            margin-bottom: 8px;
            padding-left: 20px;
            position: relative;
        }
        .feature-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #48bb78;
            font-weight: bold;
        }
        .footer {
            background: #2d3748;
            color: #a0aec0;
            text-align: center;
            padding: 30px;
            font-size: 14px;
        }
        .footer a {
            color: #667eea;
            text-decoration: none;
        }
        .vietnam-flag {
            font-size: 24px;
            margin: 0 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1><span class="vietnam-flag">🇻🇳</span>Leo Loves Travel App</h1>
            <p>Your comprehensive guide to exploring Vietnam</p>
        </div>
        
        <div class="content">
            <h2>${type === 'confirmation' ? 'Verify Your Email' : 'Welcome Back'}</h2>
            <p>
                ${type === 'confirmation' 
                    ? 'Thank you for joining Leo Loves Travel App! Click the button below to verify your email and start exploring 16 amazing Vietnamese destinations.'
                    : 'Click the button below to access your account.'
                }
            </p>
            
            <a href="${confirmationUrl}" class="btn">
                ${type === 'confirmation' ? 'Verify Email Address' : 'Access Your Account'}
            </a>
            
            ${type === 'confirmation' ? `
            <div class="features">
                <h3>What awaits you:</h3>
                <ul class="feature-list">
                    <li>16 detailed destination guides from Hanoi to Ho Chi Minh City</li>
                    <li>200+ authentic attractions with real-time Google data</li>
                    <li>Top-rated restaurants with live ratings and reviews</li>
                    <li>Cultural festivals and events during your travel dates</li>
                    <li>Personal itinerary planning and photo albums</li>
                    <li>Multi-language support (English, Vietnamese, Chinese)</li>
                </ul>
            </div>
            ` : ''}
            
            <p style="font-size: 14px; color: #718096; margin-top: 30px;">
                If the button doesn't work, copy and paste this link into your browser:<br>
                <a href="${confirmationUrl}" style="color: #667eea; word-break: break-all;">${confirmationUrl}</a>
            </p>
        </div>
        
        <div class="footer">
            <p>Vietnam Travel Guide &copy; 2025</p>
            <p>Premium travel experiences for authentic Vietnamese adventures</p>
        </div>
    </div>
</body>
</html>`;

  return template;
};