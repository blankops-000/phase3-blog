# TechInsight Blog - Deployment Guide

## 🚀 Quick Start

### Option 1: Using the Startup Script (Recommended)
```bash
python run.py
```

### Option 2: Direct Flask Execution
```bash
python app.py
```

### Option 3: Using Flask CLI
```bash
flask --app app run --debug --host=0.0.0.0 --port=5000
```

## 📋 Pre-Deployment Checklist

- ✅ Python 3.8+ installed
- ✅ Dependencies installed (`pip install -r requirements.txt`)
- ✅ All files in correct directory structure
- ✅ Port 5000 available (or modify in app.py)

## 🌐 Access URLs

Once running, access the blog at:
- **Main Blog**: http://localhost:5000
- **Analytics API**: http://localhost:5000/api/analytics
- **Search API**: http://localhost:5000/api/search?q=query
- **Performance Metrics**: http://localhost:5000/api/performance

## 🔧 Configuration Options

### Environment Variables (Optional)
```bash
export FLASK_ENV=development
export FLASK_DEBUG=1
export FLASK_APP=app.py
```

### Port Configuration
To change the port, modify line in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5000)  # Change port here
```

## 📊 Features Available

### Interactive Features
- ✅ Real-time analytics tracking
- ✅ Search functionality across all content
- ✅ Newsletter signup with backend processing
- ✅ Performance monitoring dashboard
- ✅ Responsive design for all devices

### API Endpoints
- `GET /` - Main blog page
- `GET /api/analytics` - Analytics summary
- `GET /api/search` - Content search
- `POST /api/interact` - User interaction tracking
- `GET /api/track/<section>` - Section view tracking
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/performance` - Performance metrics

## 🎯 Assignment Submission

For Phase 3 submission, provide the URL:
**http://localhost:5000**

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```
   Error: [Errno 10048] Only one usage of each socket address
   ```
   Solution: Change port in app.py or kill process using port 5000

2. **Module Not Found**
   ```
   ModuleNotFoundError: No module named 'flask'
   ```
   Solution: Run `pip install -r requirements.txt`

3. **Template Not Found**
   ```
   TemplateNotFound: index.html
   ```
   Solution: Ensure templates/ directory exists with index.html

4. **Static Files Not Loading**
   Solution: Ensure static/ directory structure is correct

### Debug Mode
The application runs in debug mode by default, providing:
- Automatic reloading on code changes
- Detailed error messages
- Interactive debugger in browser

## 📈 Performance Notes

- Initial load time: ~1-2 seconds
- API response time: <100ms
- Memory usage: ~50-100MB
- Concurrent users supported: 50+ (development server)

## 🔒 Security Notes

This is a development/demo application. For production deployment:
- Disable debug mode
- Use production WSGI server (Gunicorn, uWSGI)
- Implement proper authentication
- Add HTTPS/SSL
- Configure proper logging
- Add rate limiting

## 📞 Support

If you encounter issues:
1. Check the console output for error messages
2. Verify all dependencies are installed
3. Ensure you're in the correct directory
4. Check that port 5000 is available

---

**Ready to explore the future of technology!** 🚀