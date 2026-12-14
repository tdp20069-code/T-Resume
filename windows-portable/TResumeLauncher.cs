using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace TResumePortable
{
    internal static class Program
    {
        private const int PreferredPort = 41731;
        private const string MutexName = "Local\\TResumePortableApp_v1";

        [STAThread]
        private static int Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            string exeDir = AppDomain.CurrentDomain.BaseDirectory;
            string wwwDir = Path.Combine(exeDir, "www");
            string profileDir = Path.Combine(exeDir, "data");
            string indexPath = Path.Combine(wwwDir, "index.html");
            string activePortFile = Path.Combine(profileDir, "active.port");

            if (!File.Exists(indexPath))
            {
                MessageBox.Show(
                    "未找到应用资源目录 www，请不要将 T简历.exe 单独移出文件夹。",
                    "T简历 - 启动失败",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return 1;
            }

            bool createdNew;
            using (Mutex instanceMutex = new Mutex(true, MutexName, out createdNew))
            {
                if (!createdNew)
                {
                    int runningPort = ReadActivePort(activePortFile, PreferredPort);
                    string existingUrl = string.Format("http://127.0.0.1:{0}/", runningPort);
                    string existingBrowser = FindChromiumBrowser();
                    if (!string.IsNullOrEmpty(existingBrowser))
                    {
                        LaunchAppBrowser(existingBrowser, existingUrl, profileDir, false);
                    }
                    else
                    {
                        OpenDefaultBrowser(existingUrl);
                    }
                    return 0;
                }

                Directory.CreateDirectory(profileDir);
                LoopbackStaticServer server = null;
                try
                {
                    server = new LoopbackStaticServer(wwwDir);
                    int port = server.Start(PreferredPort);
                    File.WriteAllText(activePortFile, port.ToString(), Encoding.UTF8);

                    string appUrl = string.Format("http://127.0.0.1:{0}/", port);
                    string browserPath = FindChromiumBrowser();

                    if (!string.IsNullOrEmpty(browserPath))
                    {
                        bool waited = LaunchAppBrowser(browserPath, appUrl, profileDir, true);
                        if (!waited)
                        {
                            RunFallbackWindow(appUrl);
                        }
                    }
                    else
                    {
                        OpenDefaultBrowser(appUrl);
                        RunFallbackWindow(appUrl);
                    }
                }
                catch (Exception ex)
                {
                    MessageBox.Show(
                        "启动 T简历 时发生错误：\r\n" + ex.Message,
                        "T简历 - 启动失败",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Error
                    );
                    return 1;
                }
                finally
                {
                    if (server != null)
                    {
                        server.Stop();
                    }
                    try
                    {
                        if (File.Exists(activePortFile))
                        {
                            File.Delete(activePortFile);
                        }
                    }
                    catch
                    {
                    }
                    try
                    {
                        instanceMutex.ReleaseMutex();
                    }
                    catch
                    {
                    }
                }
            }

            return 0;
        }

        private static int ReadActivePort(string activePortFile, int fallbackPort)
        {
            try
            {
                if (File.Exists(activePortFile))
                {
                    string text = File.ReadAllText(activePortFile, Encoding.UTF8).Trim();
                    int parsed;
                    if (int.TryParse(text, out parsed) && parsed > 0 && parsed <= 65535)
                    {
                        return parsed;
                    }
                }
            }
            catch
            {
            }
            return fallbackPort;
        }

        private static string FindChromiumBrowser()
        {
            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string[] candidates = new string[]
            {
                @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Google\Chrome\Application\chrome.exe",
                @"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
                Path.Combine(localAppData, @"Google\Chrome\Application\chrome.exe")
            };

            for (int i = 0; i < candidates.Length; i++)
            {
                if (!string.IsNullOrEmpty(candidates[i]) && File.Exists(candidates[i]))
                {
                    return candidates[i];
                }
            }
            return null;
        }

        private static bool LaunchAppBrowser(string browserPath, string url, string profileDir, bool waitForExit)
        {
            string args = string.Format(
                "--app=\"{0}\" --user-data-dir=\"{1}\" --window-size=1380,880 --no-first-run --no-default-browser-check --disable-background-mode",
                url,
                profileDir
            );

            ProcessStartInfo psi = new ProcessStartInfo();
            psi.FileName = browserPath;
            psi.Arguments = args;
            psi.UseShellExecute = false;

            Process proc = Process.Start(psi);
            if (proc == null)
            {
                return false;
            }

            if (waitForExit)
            {
                proc.WaitForExit();
            }
            return true;
        }

        private static void OpenDefaultBrowser(string url)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo();
                psi.FileName = url;
                psi.UseShellExecute = true;
                Process.Start(psi);
            }
            catch
            {
            }
        }

        private static void RunFallbackWindow(string url)
        {
            Form form = new Form();
            form.Text = "T简历 正在运行";
            form.ClientSize = new Size(420, 140);
            form.FormBorderStyle = FormBorderStyle.FixedDialog;
            form.MaximizeBox = false;
            form.StartPosition = FormStartPosition.CenterScreen;

            Label label = new Label();
            label.Text = "T简历 正在运行 — 关闭此窗口将停止本地服务\r\n访问地址：" + url;
            label.AutoSize = false;
            label.SetBounds(20, 20, 380, 52);
            label.Font = new Font("Microsoft YaHei UI", 9.5f);

            Button openBtn = new Button();
            openBtn.Text = "在浏览器中重新打开";
            openBtn.SetBounds(20, 86, 165, 32);
            openBtn.Click += delegate
            {
                OpenDefaultBrowser(url);
            };

            Button exitBtn = new Button();
            exitBtn.Text = "停止并退出";
            exitBtn.SetBounds(280, 86, 120, 32);
            exitBtn.Click += delegate
            {
                form.Close();
            };

            form.Controls.Add(label);
            form.Controls.Add(openBtn);
            form.Controls.Add(exitBtn);
            Application.Run(form);
        }
    }

    internal sealed class LoopbackStaticServer
    {
        private readonly string _wwwRoot;
        private readonly string _wwwRootWithSep;
        private readonly Dictionary<string, string> _mimeTypes;
        private TcpListener _listener;
        private volatile bool _running;
        private Thread _acceptThread;

        public LoopbackStaticServer(string wwwDir)
        {
            _wwwRoot = Path.GetFullPath(wwwDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            _wwwRootWithSep = _wwwRoot + Path.DirectorySeparatorChar;
            _mimeTypes = BuildMimeTypes();
        }

        public int Start(int preferredPort)
        {
            TcpListener bound = TryBindPort(preferredPort);
            if (bound == null)
            {
                for (int p = preferredPort + 1; p <= 41750; p++)
                {
                    bound = TryBindPort(p);
                    if (bound != null)
                    {
                        break;
                    }
                }
            }
            if (bound == null)
            {
                bound = TryBindPort(0);
            }
            if (bound == null)
            {
                throw new InvalidOperationException("无法绑定本地回环端口。");
            }

            _listener = bound;
            _running = true;

            _acceptThread = new Thread(AcceptLoop);
            _acceptThread.IsBackground = true;
            _acceptThread.Start();

            return ((IPEndPoint)_listener.LocalEndpoint).Port;
        }

        public void Stop()
        {
            _running = false;
            if (_listener != null)
            {
                try
                {
                    _listener.Stop();
                }
                catch
                {
                }
            }
        }

        private static TcpListener TryBindPort(int port)
        {
            TcpListener candidate = null;
            try
            {
                candidate = new TcpListener(IPAddress.Loopback, port);
                candidate.Start();
                return candidate;
            }
            catch (SocketException)
            {
                if (candidate != null)
                {
                    try { candidate.Stop(); } catch { }
                }
                return null;
            }
        }

        private void AcceptLoop()
        {
            while (_running)
            {
                try
                {
                    TcpClient client = _listener.AcceptTcpClient();
                    ThreadPool.QueueUserWorkItem(HandleClient, client);
                }
                catch (SocketException)
                {
                    if (!_running)
                    {
                        break;
                    }
                }
                catch (ObjectDisposedException)
                {
                    break;
                }
                catch
                {
                    if (!_running)
                    {
                        break;
                    }
                }
            }
        }

        private void HandleClient(object state)
        {
            TcpClient client = (TcpClient)state;
            try
            {
                client.ReceiveTimeout = 5000;
                client.SendTimeout = 5000;

                using (NetworkStream stream = client.GetStream())
                {
                    string requestLine = ReadRequestLine(stream);
                    if (string.IsNullOrEmpty(requestLine))
                    {
                        return;
                    }

                    string[] parts = requestLine.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
                    if (parts.Length < 2)
                    {
                        WriteTextResponse(stream, "400 Bad Request", "text/plain; charset=utf-8", "Bad Request", false);
                        return;
                    }

                    string method = parts[0].ToUpperInvariant();
                    string rawTarget = parts[1];

                    if (method != "GET" && method != "HEAD")
                    {
                        WriteTextResponse(stream, "405 Method Not Allowed", "text/plain; charset=utf-8", "Method Not Allowed", false);
                        return;
                    }

                    bool isHead = (method == "HEAD");
                    ServeStaticFile(stream, rawTarget, isHead);
                }
            }
            catch
            {
            }
            finally
            {
                try { client.Close(); } catch { }
            }
        }

        private static string ReadRequestLine(NetworkStream stream)
        {
            byte[] buffer = new byte[4096];
            int totalRead = 0;
            while (totalRead < buffer.Length)
            {
                int read = stream.Read(buffer, totalRead, buffer.Length - totalRead);
                if (read <= 0)
                {
                    break;
                }
                totalRead += read;
                string current = Encoding.ASCII.GetString(buffer, 0, totalRead);
                int idx = current.IndexOf("\r\n", StringComparison.Ordinal);
                if (idx >= 0)
                {
                    return current.Substring(0, idx);
                }
                int lfIdx = current.IndexOf('\n');
                if (lfIdx >= 0)
                {
                    return current.Substring(0, lfIdx).TrimEnd('\r');
                }
            }
            return null;
        }

        private void ServeStaticFile(NetworkStream stream, string rawTarget, bool isHead)
        {
            int queryIndex = rawTarget.IndexOf('?');
            string cleanTarget = queryIndex >= 0 ? rawTarget.Substring(0, queryIndex) : rawTarget;

            try
            {
                cleanTarget = Uri.UnescapeDataString(cleanTarget);
            }
            catch
            {
                WriteTextResponse(stream, "400 Bad Request", "text/plain; charset=utf-8", "Invalid URL", isHead);
                return;
            }

            if (string.IsNullOrEmpty(cleanTarget) || cleanTarget == "/")
            {
                cleanTarget = "/index.html";
            }

            string relative = cleanTarget.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
            string candidate = Path.GetFullPath(Path.Combine(_wwwRoot, relative));

            if (!candidate.StartsWith(_wwwRootWithSep, StringComparison.OrdinalIgnoreCase) &&
                !string.Equals(candidate, _wwwRoot, StringComparison.OrdinalIgnoreCase))
            {
                WriteTextResponse(stream, "403 Forbidden", "text/plain; charset=utf-8", "Forbidden", isHead);
                return;
            }

            if (Directory.Exists(candidate))
            {
                candidate = Path.Combine(candidate, "index.html");
            }

            if (!File.Exists(candidate))
            {
                if (string.IsNullOrEmpty(Path.GetExtension(relative)))
                {
                    string spaFallback = Path.Combine(_wwwRoot, "index.html");
                    if (File.Exists(spaFallback))
                    {
                        candidate = spaFallback;
                    }
                }
            }

            if (!File.Exists(candidate))
            {
                WriteTextResponse(stream, "404 Not Found", "text/plain; charset=utf-8", "Not Found", isHead);
                return;
            }

            byte[] content = File.ReadAllBytes(candidate);
            string ext = Path.GetExtension(candidate);
            string contentType = GetContentType(ext);
            string cacheControl = candidate.IndexOf(Path.DirectorySeparatorChar + "assets" + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase) >= 0
                ? "public, max-age=31536000, immutable"
                : "no-cache";

            WriteBytesResponse(stream, "200 OK", contentType, cacheControl, content, isHead);
        }

        private string GetContentType(string ext)
        {
            if (!string.IsNullOrEmpty(ext))
            {
                string found;
                if (_mimeTypes.TryGetValue(ext.ToLowerInvariant(), out found))
                {
                    return found;
                }
            }
            return "application/octet-stream";
        }

        private static void WriteTextResponse(NetworkStream stream, string status, string contentType, string bodyText, bool isHead)
        {
            byte[] body = Encoding.UTF8.GetBytes(bodyText);
            WriteBytesResponse(stream, status, contentType, "no-store", body, isHead);
        }

        private static void WriteBytesResponse(NetworkStream stream, string status, string contentType, string cacheControl, byte[] body, bool isHead)
        {
            StringBuilder headers = new StringBuilder();
            headers.AppendFormat("HTTP/1.1 {0}\r\n", status);
            headers.AppendFormat("Content-Type: {0}\r\n", contentType);
            headers.AppendFormat("Content-Length: {0}\r\n", body.Length);
            headers.AppendFormat("Cache-Control: {0}\r\n", cacheControl);
            headers.Append("Connection: close\r\n");
            headers.Append("\r\n");

            byte[] headerBytes = Encoding.ASCII.GetBytes(headers.ToString());
            stream.Write(headerBytes, 0, headerBytes.Length);
            if (!isHead && body.Length > 0)
            {
                stream.Write(body, 0, body.Length);
            }
            stream.Flush();
        }

        private static Dictionary<string, string> BuildMimeTypes()
        {
            Dictionary<string, string> map = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            map[".html"] = "text/html; charset=utf-8";
            map[".htm"] = "text/html; charset=utf-8";
            map[".js"] = "application/javascript; charset=utf-8";
            map[".mjs"] = "application/javascript; charset=utf-8";
            map[".css"] = "text/css; charset=utf-8";
            map[".svg"] = "image/svg+xml";
            map[".png"] = "image/png";
            map[".jpg"] = "image/jpeg";
            map[".jpeg"] = "image/jpeg";
            map[".ico"] = "image/x-icon";
            map[".json"] = "application/json; charset=utf-8";
            map[".webmanifest"] = "application/manifest+json; charset=utf-8";
            map[".woff2"] = "font/woff2";
            map[".woff"] = "font/woff";
            map[".txt"] = "text/plain; charset=utf-8";
            return map;
        }
    }
}
