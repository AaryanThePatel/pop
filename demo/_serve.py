import functools, http.server, socketserver

DIR = "/Users/aaryanpatel/Desktop/Project X/demo"
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIR)
with socketserver.TCPServer(("", 8000), Handler) as httpd:
    httpd.serve_forever()
