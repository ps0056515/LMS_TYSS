/**
 * Linux cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'linux-basics',
    title: 'Linux Commands',
    topic: 'Linux',
    content: `# Linux Commands

## File Operations
\`\`\`bash
ls -la
cd /path
pwd
cp -r src dest
mv src dest
rm -rf dir
mkdir -p a/b/c
touch file
\`\`\`

## View & Search
\`\`\`bash
cat file
head -n 5 file
tail -f file              # follow
less file
grep "pattern" file -r
grep -E "regex" file
find . -name "*.txt"
find . -type f -mtime -7  # modified last 7 days
\`\`\`

## Permissions
\`\`\`bash
chmod 755 file            # rwxr-xr-x
chmod +x script.sh
chown user:group file
umask
\`\`\`

## Processes
\`\`\`bash
ps aux
top
htop
kill -9 PID
killall process_name
nohup cmd &               # background, immune to hup
\`\`\`

## Text Processing
\`\`\`bash
sed 's/old/new/g' file
awk '{print $1}' file
sort file
uniq file
wc -l file
\`\`\`
`
  },
  {
    id: 'linux-networking',
    title: 'Linux Networking',
    topic: 'Linux',
    content: `# Linux Networking

## Basics
\`\`\`bash
ping host
curl https://example.com
wget url
ssh user@host
scp file user@host:path
\`\`\`

## Ports & Sockets
\`\`\`bash
netstat -tuln
ss -tuln
lsof -i :8080
\`\`\`

## Firewall (iptables / ufw)
\`\`\`bash
ufw status
ufw allow 22
ufw enable
\`\`\`

## DNS
\`\`\`bash
dig example.com
nslookup example.com
\`\`\`
`
  },
  {
    id: 'linux-system',
    title: 'System & Disk',
    topic: 'Linux',
    content: `# System & Disk

## Disk
\`\`\`bash
df -h
du -sh *
lsblk
fdisk -l
mount
\`\`\`

## Memory
\`\`\`bash
free -h
vmstat
\`\`\`

## System Info
\`\`\`bash
uname -a
hostname
uptime
who
\`\`\`

## Packages
\`\`\`bash
apt update && apt install pkg    # Debian/Ubuntu
yum install pkg                   # RHEL/CentOS
\`\`\`
`
  }
];
