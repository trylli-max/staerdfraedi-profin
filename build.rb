# encoding: utf-8
require "base64"
Dir.chdir(File.dirname(File.expand_path(__FILE__)))
html = File.read("src.html", encoding: "UTF-8")
css_katex = File.read("vendor/katex/katex.min.css", encoding: "UTF-8")
css_katex.gsub!(/,url\([^)]*\.woff\) format\("woff"\)/, "")
css_katex.gsub!(/,url\([^)]*\.ttf\) format\("truetype"\)/, "")
css_katex.gsub!(/url\((?:["']?)(fonts\/[^)"']+\.woff2)(?:["']?)\)/) { "url(data:font/woff2;base64,#{Base64.strict_encode64(File.binread("vendor/katex/" + $1))})" }
raise "fonts left" if css_katex =~ /url\(fonts/
html.sub!(%r{<link rel="stylesheet" href="vendor/katex/katex.min.css">}) { "<style>\n#{css_katex}\n</style>" } or raise "katex css"
html.sub!(%r{<link rel="stylesheet" href="css/style.css">}) { "<style>\n#{File.read("css/style.css", encoding: "UTF-8")}\n</style>" } or raise "css"
html.gsub!(%r{<script src="([^"]+)"></script>}) do
  src = File.read($1, encoding: "UTF-8").gsub("</script", "<\\/script")
  "<script>\n#{src}\n</script>"
end
File.write("index.html", html)
puts "#{(html.bytesize / 1024.0).round} KB, scripts left: #{html.scan(/<script src/).size}"
