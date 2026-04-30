// Global variables
let selectedDistribution = '';
let selectedDesktop = '';
let currentTab = 'overview';

// Database of Linux distributions and their information
const distributionData = {
    debian: {
        name: 'Debian',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Stabil ve güvenilir, sunucular için ideal',
        basedOn: 'Bağımsız',
        releaseCycle: 'Yaklaşık 2 yılda bir',
        architecture: 'amd64, i386, arm64, armhf',
        kernelVersion: '6.x LTS',
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            minDisk: '10GB',
            recommendedDisk: '20GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo apt install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'Thunderbird', command: 'sudo apt install thunderbird', icon: 'fa-envelope', category: 'email' },
            { name: 'Atom', command: 'sudo apt install atom', icon: 'fa-code', category: 'development' },
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad', category: 'gaming' },
            { name: 'Krita', command: 'sudo apt install krita', icon: 'fa-paint-brush', category: 'graphics' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo apt install python3 python3-pip', icon: 'fa-python' },
            { name: 'GCC', command: 'sudo apt install build-essential', icon: 'fa-cogs' },
            { name: 'Make', command: 'sudo apt install make', icon: 'fa-hammer' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' },
            { name: 'Proton', command: 'sudo apt install steam-installer', icon: 'fa-atom' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo apt install clamav', icon: 'fa-virus' },
            { name: 'Fail2Ban', command: 'sudo apt install fail2ban', icon: 'fa-ban' },
            { name: 'GnuPG', command: 'sudo apt install gnupg', icon: 'fa-key' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' },
            { name: 'Kdenlive', command: 'sudo apt install kdenlive', icon: 'fa-video' },
            { name: 'Blender', command: 'sudo apt install blender', icon: 'fa-cube' }
        ],
        tips: [
            'Debian stabil olduğu için en son yazılımları hemen almayabilir',
            'Backports deposundan daha yeni paketler kurabilirsiniz',
            'sudo aptitude daha gelişmiş bir paket yöneticisidir',
            'Non-free reposunu aktifleştirerek telif haklı yazılımları kurabilirsiniz'
        ],
        troubleshooting: [
            { problem: 'Sistem güncellemesi çalışmıyor', solution: 'sudo dpkg --configure -a && sudo apt update' },
            { problem: 'WiFi çalışmıyor', solution: 'sudo apt install firmware-iwlwifi && reboot' },
            { problem: 'Ses gelmiyor', solution: 'sudo apt install pulseaudio pavucontrol' },
            { problem: 'Ekran kartı sürücüleri', solution: 'sudo apt install nvidia-driver' }
        ]
    },
    ubuntu: {
        name: 'Ubuntu',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Kullanıcı dostu ve popüler',
        basedOn: 'Debian',
        releaseCycle: '6 ayda bir (LTS: 2 yılda bir)',
        architecture: 'amd64, i386, arm64, armhf, ppc64el, s390x',
        kernelVersion: '6.x LTS',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '25GB',
            recommendedDisk: '50GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo apt install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'Slack', command: 'sudo snap install slack', icon: 'fa-comments', category: 'communication' },
            { name: 'VS Code', command: 'sudo snap install code', icon: 'fa-code', category: 'development' },
            { name: 'Discord', command: 'sudo snap install discord', icon: 'fa-discord', category: 'communication' },
            { name: 'Spotify', command: 'sudo snap install spotify', icon: 'fa-music', category: 'multimedia' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo apt install python3 python3-pip', icon: 'fa-python' },
            { name: 'Java', command: 'sudo apt install default-jdk', icon: 'fa-java' },
            { name: 'Ruby', command: 'sudo apt install ruby-full', icon: 'fa-gem' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' },
            { name: 'Heroic Games', command: 'sudo snap install heroic-games-launcher', icon: 'fa-rocket' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo apt install clamav', icon: 'fa-virus' },
            { name: 'Rkhunter', command: 'sudo apt install rkhunter', icon: 'fa-search' },
            { name: 'SELinux', command: 'sudo apt install selinux-utils', icon: 'fa-lock' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' },
            { name: 'OBS Studio', command: 'sudo apt install obs-studio', icon: 'fa-broadcast-tower' },
            { name: 'Kdenlive', command: 'sudo apt install kdenlive', icon: 'fa-video' }
        ],
        tips: [
            'PPA deposu ile ek yazılımlar kurabilirsiniz',
            'Snap paketleri ile daha yeni uygulama sürümleri kullanabilirsiniz',
            'Ubuntu Software Center ile grafiksel olarak uygulama kurabilirsiniz',
            'Timeshift ile sistem yedeklemeleri yapabilirsiniz'
        ],
        troubleshooting: [
            { problem: 'Snap uygulamaları çalışmıyor', solution: 'sudo snap refresh' },
            { problem: 'Sistem yavaş', solution: 'sudo apt autoremove && sudo apt autoclean' },
            { problem: 'Ağ bağlantısı sorunları', solution: 'sudo systemctl restart NetworkManager' },
            { problem: 'Bluetooth çalışmıyor', solution: 'sudo apt install bluez && sudo systemctl restart bluetooth' }
        ]
    },
    fedora: {
        name: 'Fedora',
        packageManager: 'dnf',
        updateCommand: 'sudo dnf update',
        installCommand: 'sudo dnf install <package>',
        description: 'Güncel teknolojiler ve yenilikler',
        basedOn: 'Red Hat',
        releaseCycle: '6 ayda bir',
        architecture: 'amd64, i386, arm64, armhf',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '20GB',
            recommendedDisk: '40GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo dnf install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo dnf install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo dnf install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo dnf install vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'Flatpak apps', command: 'flatpak install flathub <app>', icon: 'fa-box', category: 'general' },
            { name: 'Steam', command: 'sudo dnf install steam', icon: 'fa-gamepad', category: 'gaming' },
            { name: 'Discord', command: 'flatpak install flathub com.discordapp.Discord', icon: 'fa-discord', category: 'communication' },
            { name: 'VS Code', command: 'sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc && sudo dnf install code', icon: 'fa-code', category: 'development' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo dnf install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo dnf install docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo dnf install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo dnf install python3 python3-pip', icon: 'fa-python' },
            { name: 'Go', command: 'sudo dnf install golang', icon: 'fa-code' },
            { name: 'Rust', command: 'sudo dnf install rust cargo', icon: 'fa-cog' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo dnf install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo dnf install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo dnf install wine', icon: 'fa-wine-glass' },
            { name: 'Proton', command: 'sudo dnf install proton', icon: 'fa-atom' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo dnf install firewalld', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo dnf install clamav', icon: 'fa-virus' },
            { name: 'SELinux', command: 'sudo dnf install policycoreutils', icon: 'fa-lock' },
            { name: 'AIDE', command: 'sudo dnf install aide', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo dnf install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo dnf install audacity', icon: 'fa-microphone' },
            { name: 'OBS Studio', command: 'sudo dnf install obs-studio', icon: 'fa-broadcast-tower' },
            { name: 'Kdenlive', command: 'sudo dnf install kdenlive', icon: 'fa-video' }
        ],
        tips: [
            'RPM Fusion deposu ile telif haklı yazılımları kurabilirsiniz',
            'Flatpak ile daha fazla uygulama erişebilirsiniz',
            'sudo dnf history ile yapılan değişiklikleri görebilirsiniz',
            'Fedora Workstation rpm-ostree ile sistem yönetimi sunar'
        ],
        troubleshooting: [
            { problem: 'RPM Fusion deposu eklenemiyor', solution: 'sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm' },
            { problem: 'Wayland uygulamaları çalışmıyor', solution: 'Xorg session ile giriş yapın' },
            { problem: 'SELinux engelliyor', solution: 'sudo setenforce 0' },
            { problem: 'GPG key hatası', solution: 'sudo dnf clean all && sudo dnf update' }
        ]
    },
    arch: {
        name: 'Arch Linux',
        packageManager: 'pacman',
        updateCommand: 'sudo pacman -Syu',
        installCommand: 'sudo pacman -S <package>',
        description: 'Minimal ve özelleştirilebilir',
        basedOn: 'Bağımsız',
        releaseCycle: 'Rolling release',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '512MB',
            recommendedRam: '2GB',
            minDisk: '8GB',
            recommendedDisk: '20GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo pacman -S firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo pacman -S libreoffice-fresh', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo pacman -S gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo pacman -S vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'AUR packages', command: 'yay -S <package>', icon: 'fa-box', category: 'general' },
            { name: 'Discord', command: 'sudo pacman -S discord', icon: 'fa-discord', category: 'communication' },
            { name: 'VS Code', command: 'yay -S visual-studio-code-bin', icon: 'fa-code', category: 'development' },
            { name: 'Spotify', command: 'yay -S spotify', icon: 'fa-music', category: 'multimedia' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo pacman -S git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo pacman -S docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo pacman -S nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo pacman -S python python-pip', icon: 'fa-python' },
            { name: 'Go', command: 'sudo pacman -S go', icon: 'fa-code' },
            { name: 'Rust', command: 'sudo pacman -S rust', icon: 'fa-cog' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo pacman -S steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo pacman -S lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo pacman -S wine', icon: 'fa-wine-glass' },
            { name: 'Heroic Games', command: 'yay -S heroic-games-launcher-bin', icon: 'fa-rocket' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo pacman -S ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo pacman -S clamav', icon: 'fa-virus' },
            { name: 'Fail2Ban', command: 'sudo pacman -S fail2ban', icon: 'fa-ban' },
            { name: 'AIDE', command: 'sudo pacman -S aide', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo pacman -S vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo pacman -S audacity', icon: 'fa-microphone' },
            { name: 'OBS Studio', command: 'sudo pacman -S obs-studio', icon: 'fa-broadcast-tower' },
            { name: 'Kdenlive', command: 'sudo pacman -S kdenlive', icon: 'fa-video' }
        ],
        tips: [
            'Arch Wiki en iyi dokümantasyon kaynağıdır',
            'AUR (Arch User Repository) ile binlerce paket erişebilirsiniz',
            'Sürekli güncelleme yapmanız önerilir',
            'pacman.conf dosyası ile sistemi özelleştirebilirsiniz'
        ],
        troubleshooting: [
            { problem: 'Pacman anahtar sorunu', solution: 'sudo pacman-key --init && sudo pacman-key --populate archlinux' },
            { problem: 'AUR paketi derlenemiyor', solution: 'yay -S --makedeps <package>' },
            { problem: 'Sistem güncellemesi başarısız', solution: 'sudo pacman -Syyu' },
            { problem: 'Veritabanı kilidi', solution: 'sudo rm /var/lib/pacman/db.lck' }
        ]
    },
    mint: {
        name: 'Linux Mint',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Windows benzeri deneyim',
        basedOn: 'Ubuntu',
        releaseCycle: 'Ubuntu ile aynı',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '5.x/6.x LTS',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '20GB',
            recommendedDisk: '40GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo apt install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'Timeshift', command: 'sudo apt install timeshift', icon: 'fa-clock', category: 'system' },
            { name: 'Gdebi', command: 'sudo apt install gdebi', icon: 'fa-box', category: 'system' },
            { name: 'Hexchat', command: 'sudo apt install hexchat', icon: 'fa-comments', category: 'communication' },
            { name: 'Thunderbird', command: 'sudo apt install thunderbird', icon: 'fa-envelope', category: 'email' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo apt install python3 python3-pip', icon: 'fa-python' },
            { name: 'GCC', command: 'sudo apt install build-essential', icon: 'fa-cogs' },
            { name: 'CMake', command: 'sudo apt install cmake', icon: 'fa-cogs' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' },
            { name: 'PlayOnLinux', command: 'sudo apt install playonlinux', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo apt install clamav', icon: 'fa-virus' },
            { name: 'Gufw', command: 'sudo apt install gufw', icon: 'fa-shield-alt' },
            { name: 'Rkhunter', command: 'sudo apt install rkhunter', icon: 'fa-search' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' },
            { name: 'Kdenlive', command: 'sudo apt install kdenlive', icon: 'fa-video' },
            { name: 'Inkscape', command: 'sudo apt install inkscape', icon: 'fa-pen-nib' }
        ],
        tips: [
            'Timeshift ile sistem yedeklemeleri yapabilirsiniz',
            'Mint Software Manager ile kolayca uygulama kurabilirsiniz',
            'Driver Manager ile donanım sürücülerini yönetebilirsiniz',
            'Mint-Y tema ile modern görünüm elde edebilirsiniz'
        ],
        troubleshooting: [
            { problem: 'Update Manager çalışmıyor', solution: 'sudo apt update && sudo apt install mintupdate' },
            { problem: 'Sistem yavaş', solution: 'sudo apt autoremove && sudo apt autoclean' },
            { problem: 'WiFi sürücüleri', solution: 'sudo apt install broadcom-sta-dkms' },
            { problem: 'Masaüstü donuyor', solution: 'cinnamon --replace' }
        ]
    },
    opensuse: {
        name: 'openSUSE',
        packageManager: 'zypper',
        updateCommand: 'sudo zypper update',
        installCommand: 'sudo zypper install <package>',
        description: 'Kurumsal ve güvenilir',
        basedOn: 'Bağımsız',
        releaseCycle: 'Leap: 8 ayda bir, Tumbleweed: Rolling',
        architecture: 'amd64, i386, arm64, ppc64le',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            minDisk: '15GB',
            recommendedDisk: '30GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo zypper install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo zypper install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo zypper install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo zypper install vlc', icon: 'fa-play', category: 'multimedia' },
            { name: 'YaST', command: 'sudo zypper install yast2', icon: 'fa-cogs', category: 'system' },
            { name: 'Steam', command: 'sudo zypper install steam', icon: 'fa-gamepad', category: 'gaming' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo zypper install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo zypper install docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo zypper install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo zypper install python3 python3-pip', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo zypper install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo zypper install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo zypper install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo zypper install firewalld', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo zypper install clamav', icon: 'fa-virus' },
            { name: 'AppArmor', command: 'sudo zypper install apparmor-parser', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo zypper install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo zypper install audacity', icon: 'fa-microphone' },
            { name: 'Kdenlive', command: 'sudo zypper install kdenlive', icon: 'fa-video' }
        ],
        tips: [
            'YaST ile sistemi grafiksel olarak yönetebilirsiniz',
            'Leap daha stabil, Tumbleweed daha günceldir',
            'sudo zypper dup ile dağıtım yükseltmesi yapabilirsiniz'
        ],
        troubleshooting: [
            { problem: 'Depo eklenemiyor', solution: 'sudo zypper ar --refresh <repo-url>' },
            { problem: 'Paket bağımlılık sorunu', solution: 'sudo zypper install --force-resolution <package>' },
            { problem: 'YaST çalışmıyor', solution: 'sudo zypper install --force yast2' }
        ]
    },
    centos: {
        name: 'CentOS',
        packageManager: 'yum/dnf',
        updateCommand: 'sudo yum update',
        installCommand: 'sudo yum install <package>',
        description: 'Enterprise stabilitesi',
        basedOn: 'Red Hat Enterprise Linux',
        releaseCycle: 'Yaklaşık 10 yılda bir',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '3.x/4.x LTS',
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            minDisk: '10GB',
            recommendedDisk: '20GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo yum install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo yum install libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo yum install gimp', icon: 'fa-image', category: 'graphics' },
            { name: 'VLC', command: 'sudo yum install vlc', icon: 'fa-play', category: 'multimedia' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo yum install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo yum install docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo yum install nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo yum install python3 python3-pip', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo yum install steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo yum install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo yum install firewalld', icon: 'fa-shield-alt' },
            { name: 'SELinux', command: 'sudo yum install policycoreutils', icon: 'fa-lock' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo yum install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo yum install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Enterprise ortamları için idealdir',
            'EPEL deposu ile daha fazla paket erişebilirsiniz',
            'Uzun destek süresi sunar'
        ],
        troubleshooting: [
            { problem: 'EPEL deposu eklenemiyor', solution: 'sudo yum install epel-release' },
            { problem: 'SELinux engelliyor', solution: 'sudo setenforce 0' }
        ]
    },
    gentoo: {
        name: 'Gentoo',
        packageManager: 'Portage',
        updateCommand: 'sudo emerge --update --deep --newuse @world',
        installCommand: 'sudo emerge <package>',
        description: 'Kaynaktan derleme',
        basedOn: 'Bağımsız',
        releaseCycle: 'Rolling release',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '512MB',
            recommendedRam: '1GB',
            minDisk: '5GB',
            recommendedDisk: '15GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo emerge www-client/firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo emerge app-office/libreoffice', icon: 'fa-file-word', category: 'office' },
            { name: 'GIMP', command: 'sudo emerge media-gfx/gimp', icon: 'fa-image', category: 'graphics' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo emerge dev-vcs/git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo emerge app-containers/docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo emerge nodejs', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo emerge python', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo emerge games-util/steam-launcher', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo emerge app-emulation/wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo emerge net-firewall/iptables', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo emerge app-antivirus/clamav', icon: 'fa-virus' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo emerge media-video/vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo emerge media-sound/audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'USE flags ile paket özelleştirmesi yapabilirsiniz',
            'make.conf dosyası ile derleme ayarları',
            'En optimize edilebilir sistemdir'
        ],
        troubleshooting: [
            { problem: 'Derleme hatası', solution: 'sudo emerge --info <package> && emerge --resume' },
            { problem: 'Bağımlılık çakışması', solution: 'sudo emerge --unmerge <package>' }
        ]
    },
    slackware: {
        name: 'Slackware',
        packageManager: 'pkgtool',
        updateCommand: 'slackpkg update && slackpkg upgrade-all',
        installCommand: 'slackpkg install <package>',
        description: 'Klasik ve stabil',
        basedOn: 'Bağımsız',
        releaseCycle: 'Düzensiz, büyük güncellemeler',
        architecture: 'amd64, i386',
        kernelVersion: '5.x/6.x',
        systemRequirements: {
            minRam: '256MB',
            recommendedRam: '512MB',
            minDisk: '2GB',
            recommendedDisk: '10GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'slackpkg install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'slackpkg install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'slackpkg install git', icon: 'fa-code-branch' },
            { name: 'Python', command: 'slackpkg install python', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'slackpkg install steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'slackpkg install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'slackpkg install iptables', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'slackpkg install vlc', icon: 'fa-play' }
        ],
        tips: [
            'En eski Linux dağıtımlarından biridir',
            'Minimal ve stabil sistem',
            'Manuel konfigürasyon gerektirir'
        ],
        troubleshooting: [
            { problem: 'Paket bulunamadı', solution: 'slackpkg update' },
            { problem: 'Bağımlılık sorunu', solution: 'ldd <binary>' }
        ]
    },
    alpine: {
        name: 'Alpine Linux',
        packageManager: 'apk',
        updateCommand: 'sudo apk update && sudo apk upgrade',
        installCommand: 'sudo apk add <package>',
        description: 'Hafif ve güvenli',
        basedOn: 'Bağımsız',
        releaseCycle: '6 ayda bir',
        architecture: 'amd64, i386, arm64, armhf',
        kernelVersion: '6.x LTS',
        systemRequirements: {
            minRam: '256MB',
            recommendedRam: '512MB',
            minDisk: '1GB',
            recommendedDisk: '5GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apk add firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apk add libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apk add git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apk add docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apk add nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo apk add python3 py3-pip', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apk add steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apk add wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apk add iptables', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo apk add clamav', icon: 'fa-virus' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apk add vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apk add audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Container ve embedded sistemler için ideal',
            'Musl libc kullanır',
            'Minimal ve güvenli tasarım'
        ],
        troubleshooting: [
            { problem: 'Paket bulunamadı', solution: 'sudo apk update' },
            { problem: 'Çalıştırma izni', solution: 'chmod +x <file>' }
        ]
    },
    kali: {
        name: 'Kali Linux',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Penetrasyon testi',
        basedOn: 'Debian',
        releaseCycle: 'Rolling release',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '20GB',
            recommendedDisk: '40GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Python', command: 'sudo apt install python3 python3-pip', icon: 'fa-python' },
            { name: 'Metasploit', command: 'sudo apt install metasploit-framework', icon: 'fa-bug' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Nmap', command: 'sudo apt install nmap', icon: 'fa-search' },
            { name: 'Wireshark', command: 'sudo apt install wireshark', icon: 'fa-network-wired' },
            { name: 'Burp Suite', command: 'sudo apt install burpsuite', icon: 'fa-shield-alt' },
            { name: 'John the Ripper', command: 'sudo apt install john', icon: 'fa-key' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            '600+ önceden yüklenmiş güvenlik aracı',
            'Penetrasyon testi ve siber güvenlik için',
            'Debian tabanlı stabil sistem'
        ],
        troubleshooting: [
            { problem: 'Ağ aracı çalışmıyor', solution: 'sudo service networking restart' },
            { problem: 'Root yetkisi gerekli', solution: 'sudo su' }
        ]
    },
    popos: {
        name: 'Pop!_OS',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Geliştirici odaklı',
        basedOn: 'Ubuntu',
        releaseCycle: 'Ubuntu ile aynı',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '4GB',
            recommendedRam: '8GB',
            minDisk: '25GB',
            recommendedDisk: '50GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' },
            { name: 'VS Code', command: 'sudo apt install code', icon: 'fa-code' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo apt install clamav', icon: 'fa-virus' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Geliştiriciler için optimize edilmiş',
            'Cosmic DE masaüstü ortamı',
            'Ubuntu LTS tabanlı stabil sistem'
        ],
        troubleshooting: [
            { problem: 'Cosmic DE sorunları', solution: 'sudo systemctl restart cosmic' },
            { problem: 'Tiling çalışmıyor', solution: 'cosmic-settings' }
        ]
    },
    elementary: {
        name: 'Elementary OS',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'macOS benzeri',
        basedOn: 'Ubuntu',
        releaseCycle: 'Ubuntu LTS ile aynı',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '5.x LTS',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '15GB',
            recommendedDisk: '30GB'
        },
        popularApps: [
            { name: 'Epiphany', command: 'sudo apt install epiphany-browser', icon: 'fa-globe', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Pantheon masaüstü ortamı',
            'macOS benzeri kullanıcı deneyimi',
            'AppCenter ile uygulama yönetimi'
        ],
        troubleshooting: [
            { problem: 'AppCenter çalışmıyor', solution: 'sudo systemctl restart appcenter' },
            { problem: 'Wingpanel sorunları', solution: 'killall wingpanel && wingpanel &' }
        ]
    },
    zorin: {
        name: 'Zorin OS',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Windows geçişi',
        basedOn: 'Ubuntu',
        releaseCycle: 'Ubuntu LTS ile aynı',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x LTS',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '20GB',
            recommendedDisk: '40GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo apt install lutris', icon: 'fa-gamepad' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Windows kullanıcıları için tasarlandı',
            'Zorin Appearance ile tema özelleştirme',
            'Windows benzeri layout seçenekleri'
        ],
        troubleshooting: [
            { problem: 'Zorin Appearance çalışmıyor', solution: 'sudo apt install --reinstall zorin-appearance-layouts' },
            { problem: 'Layout değiştirme', solution: 'zorin-appearance-layouts' }
        ]
    },
    deepin: {
        name: 'Deepin',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Çin\'den elegant',
        basedOn: 'Debian',
        releaseCycle: 'Yaklaşık 2 yılda bir',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '5.x',
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            minDisk: '15GB',
            recommendedDisk: '30GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Deepin Desktop Environment (DDE)',
            'Elegant ve modern arayüz',
            'Çin yazılım ekosistemi entegrasyonu'
        ],
        troubleshooting: [
            { problem: 'DDE başlatma sorunu', solution: 'sudo systemctl restart dde-dock' },
            { problem: 'Control Center çalışmıyor', solution: 'deepin-control-center' }
        ]
    },
    mx: {
        name: 'MX Linux',
        packageManager: 'apt',
        updateCommand: 'sudo apt update && sudo apt upgrade',
        installCommand: 'sudo apt install <package>',
        description: 'Orta seviye',
        basedOn: 'Debian',
        releaseCycle: 'Debian Stable ile aynı',
        architecture: 'amd64, i386',
        kernelVersion: '5.x LTS',
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            minDisk: '10GB',
            recommendedDisk: '25GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo apt install firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo apt install libreoffice', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo apt install git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo apt install docker.io', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo apt install nodejs npm', icon: 'fa-node-js' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo apt install steam', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo apt install wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo apt install ufw', icon: 'fa-shield-alt' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo apt install vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo apt install audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'XFCE tabanlı kullanıcı dostu sistem',
            'MX Tools ile sistem yönetimi',
            'Orta seviye kullanıcılar için ideal'
        ],
        troubleshooting: [
            { problem: 'MX Tools çalışmıyor', solution: 'sudo apt install --reinstall mx-tools' },
            { problem: 'Ağ yönetimi', solution: 'sudo service network-manager restart' }
        ]
    },
    manjaro: {
        name: 'Manjaro',
        packageManager: 'pacman',
        updateCommand: 'sudo pacman -Syu',
        installCommand: 'sudo pacman -S <package>',
        description: 'Arch tabanlı kullanıcı dostu',
        basedOn: 'Arch Linux',
        releaseCycle: 'Rolling release',
        architecture: 'amd64, i386, arm64',
        kernelVersion: '6.x',
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            minDisk: '10GB',
            recommendedDisk: '20GB'
        },
        popularApps: [
            { name: 'Firefox', command: 'sudo pacman -S firefox', icon: 'fa-firefox', category: 'browser' },
            { name: 'LibreOffice', command: 'sudo pacman -S libreoffice-fresh', icon: 'fa-file-word', category: 'office' }
        ],
        devTools: [
            { name: 'Git', command: 'sudo pacman -S git', icon: 'fa-code-branch' },
            { name: 'Docker', command: 'sudo pacman -S docker', icon: 'fa-docker' },
            { name: 'Node.js', command: 'sudo pacman -S nodejs npm', icon: 'fa-node-js' },
            { name: 'Python', command: 'sudo pacman -S python python-pip', icon: 'fa-python' }
        ],
        gamingTools: [
            { name: 'Steam', command: 'sudo pacman -S steam', icon: 'fa-gamepad' },
            { name: 'Lutris', command: 'sudo pacman -S lutris', icon: 'fa-gamepad' },
            { name: 'Wine', command: 'sudo pacman -S wine', icon: 'fa-wine-glass' }
        ],
        securityTools: [
            { name: 'Firewall', command: 'sudo pacman -S ufw', icon: 'fa-shield-alt' },
            { name: 'ClamAV', command: 'sudo pacman -S clamav', icon: 'fa-virus' }
        ],
        multimediaApps: [
            { name: 'VLC', command: 'sudo pacman -S vlc', icon: 'fa-play' },
            { name: 'Audacity', command: 'sudo pacman -S audacity', icon: 'fa-microphone' }
        ],
        tips: [
            'Arch Linux\'ın kolaylaştırılmış versiyonu',
            'Manjaro Settings Manager ile kolay yönetim',
            'Pamac paket yöneticisi'
        ],
        troubleshooting: [
            { problem: 'Pamac çalışmıyor', solution: 'sudo pkill -f pamac-tray && pamac-tray &' },
            { problem: 'AUR paketleri', solution: 'yay -S <package>' }
        ]
    }
};

// Desktop environment information
const desktopData = {
    gnome: {
        name: 'GNOME',
        shortcuts: [
            { key: 'Super + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Super + Arrow Keys', description: 'Pencereleri konumlandırma' },
            { key: 'Super + Enter', description: 'Yeni terminal açma' },
            { key: 'Alt + F2', description: 'Komut çalıştırma' },
            { key: 'Super + D', description: 'Masaüstünü göster/gizle' },
            { key: 'Super + L', description: 'Ekranı kilitle' },
            { key: 'Super + A', description: 'Uygulama menüsü' },
            { key: 'Super + S', description: 'Ekran alanları' }
        ],
        tips: [
            'GNOME Extensions ile sistemi özelleştirebilirsiniz',
            'Activities ekranından uygulamalara hızlı erişim',
            'Workspace ile sanal masaüstleri kullanabilirsiniz',
            'Dash to Panel ile taskbar benzeri görünüm elde edebilirsiniz',
            'GNOME Tweaks ile detaylı ayarlar yapabilirsiniz'
        ],
        systemRequirements: {
            minRam: '2GB',
            recommendedRam: '4GB',
            graphics: '3D加速支持'
        },
        customization: [
            { name: 'GNOME Shell Extensions', command: 'sudo apt install gnome-shell-extension-manager', icon: 'fa-puzzle-piece' },
            { name: 'Themes', command: 'mkdir -p ~/.themes && mv theme ~/.themes/', icon: 'fa-palette' },
            { name: 'Icons', command: 'mkdir -p ~/.icons && mv icons ~/.icons/', icon: 'fa-icons' },
            { name: 'Fonts', command: 'mkdir -p ~/.fonts && cp *.ttf ~/.fonts/', icon: 'fa-font' }
        ]
    },
    kde: {
        name: 'KDE Plasma',
        shortcuts: [
            { key: 'Alt + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Meta + Tab', description: 'Masaüstleri arasında geçiş' },
            { key: 'Ctrl + F', description: 'Dosya arama' },
            { key: 'Meta + L', description: 'Ekran kilitleme' },
            { key: 'Meta + T', description: 'Terminal açma' },
            { key: 'Meta + Space', description: 'KRunner açma' },
            { key: 'Ctrl + Escape', description: 'Uygulama menüsü' },
            { key: 'Meta + W', description: 'Widget gösterme' }
        ],
        tips: [
            'KDE System Settings ile detaylı özelleştirme',
            'KRunner ile hızlı komut çalıştırma',
            'Plasma widgets ile masaüstünü zenginleştirme',
            'Activities ile farklı çalışma ortamları oluşturabilirsiniz',
            'KDE Connect ile telefon entegrasyonu'
        ],
        systemRequirements: {
            minRam: '1.5GB',
            recommendedRam: '4GB',
            graphics: 'OpenGL 2.0+'
        },
        customization: [
            { name: 'KDE Store', command: 'Discover aracılığıyla indir', icon: 'fa-store' },
            { name: 'Plasma Themes', command: 'System Settings → Appearance', icon: 'fa-palette' },
            { name: 'Icons', command: 'System Settings → Icons', icon: 'fa-icons' },
            { name: 'Window Decorations', command: 'System Settings → Window Decorations', icon: 'fa-window-maximize' }
        ]
    },
    xfce: {
        name: 'XFCE',
        shortcuts: [
            { key: 'Alt + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Alt + F2', description: 'Uygulama çalıştırma' },
            { key: 'Ctrl + Escape', description: 'Menü açma' },
            { key: 'Super + P', description: 'Ekran ayarları' },
            { key: 'Ctrl + Alt + Delete', description: 'Sistem menüsü' },
            { key: 'Super + 1-9', description: 'Workspace geçiş' },
            { key: 'Alt + F4', description: 'Pencere kapatma' },
            { key: 'Super + D', description: 'Masaüstünü göster' }
        ],
        tips: [
            'XFCE Settings Manager ile kolay özelleştirme',
            'Thunar dosya yöneticisi hızlı ve hafiftir',
            'Paneli istediğiniz gibi düzenleyebilirsiniz',
            'Whisker Menu ile modern menü deneyimi',
            'Compiz ile 3D efektler ekleyebilirsiniz'
        ],
        systemRequirements: {
            minRam: '512MB',
            recommendedRam: '1GB',
            graphics: 'Temel grafik desteği'
        },
        customization: [
            { name: 'Window Manager', command: 'xfce4-settings-manager', icon: 'fa-cog' },
            { name: 'Panel Settings', command: 'xfce4-panel -p', icon: 'fa-sliders-h' },
            { name: 'Desktop Settings', command: 'xfdesktop-settings', icon: 'fa-desktop' },
            { name: 'Theme Manager', command: 'xfce4-appearance-settings', icon: 'fa-palette' }
        ]
    },
    cinnamon: {
        name: 'Cinnamon',
        shortcuts: [
            { key: 'Super + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Super + Space', description: 'Menü açma' },
            { key: 'Ctrl + Alt + Arrow Keys', description: 'Masaüstleri arasında geçiş' },
            { key: 'Super + L', description: 'Ekran kilitleme' },
            { key: 'Super + D', description: 'Masaüstünü göster' },
            { key: 'Alt + F2', description: 'Uygulama çalıştırma' },
            { key: 'Ctrl + Alt + Delete', description: 'Sistem menüsü' },
            { key: 'Super + W', description: 'Workspace seçici' }
        ],
        tips: [
            'Cinnamon Applets ile paneli zenginleştirme',
            'Nemo dosya yöneticisi özelliklidir',
            'Windows benzeri deneyim sunar',
            'Cinnamon Spices ile uzantılar eklenebilir',
            'System Settings ile detaylı ayarlar'
        ],
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            graphics: '3D加速支持'
        },
        customization: [
            { name: 'Applets', command: 'cinnamon-settings applets', icon: 'fa-th' },
            { name: 'Desklets', command: 'cinnamon-settings desklets', icon: 'fa-desktop' },
            { name: 'Extensions', command: 'cinnamon-settings extensions', icon: 'fa-puzzle-piece' },
            { name: 'Themes', command: 'cinnamon-settings themes', icon: 'fa-palette' }
        ]
    },
    mate: {
        name: 'MATE',
        shortcuts: [
            { key: 'Alt + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Alt + F1', description: 'Menü açma' },
            { key: 'Alt + F2', description: 'Uygulama çalıştırma' },
            { key: 'Ctrl + Alt + Delete', description: 'Sistem menüsü' },
            { key: 'Super + D', description: 'Masaüstünü göster' },
            { key: 'Super + W', description: 'Workspace seçici' },
            { key: 'Alt + F4', description: 'Pencere kapatma' },
            { key: 'Super + E', description: 'Dosya yöneticisi' }
        ],
        tips: [
            'Gnome 2\'nin klasik deneyimini sunar',
            'Caja dosya yöneticisi gelenekseldir',
            'Düşük sistem gereksinimleri vardır',
            'MATE Tweak ile özelleştirme',
            'Compiz Fusion ile 3D efektler'
        ],
        systemRequirements: {
            minRam: '512MB',
            recommendedRam: '1GB',
            graphics: 'Temel grafik desteği'
        },
        customization: [
            { name: 'MATE Tweak', command: 'mate-tweak', icon: 'fa-cog' },
            { name: 'Window Manager', command: 'mate-window-properties', icon: 'fa-window-maximize' },
            { name: 'Appearance', command: 'mate-appearance-properties', icon: 'fa-palette' },
            { name: 'Panel', command: 'mate-panel --reset', icon: 'fa-sliders-h' }
        ]
    },
    budgie: {
        name: 'Budgie',
        shortcuts: [
            { key: 'Super + Tab', description: 'Uygulamalar arasında geçiş' },
            { key: 'Super + Space', description: 'Raven paneli açma' },
            { key: 'Alt + F2', description: 'Uygulama çalıştırma' },
            { key: 'Ctrl + Alt + Arrow Keys', description: 'Masaüstleri arasında geçiş' },
            { key: 'Super + D', description: 'Masaüstünü göster' },
            { key: 'Super + L', description: 'Ekran kilitleme' },
            { key: 'Super + A', description: 'Uygulama menüsü' },
            { key: 'Ctrl + Escape', description: 'Menü açma' }
        ],
        tips: [
            'Raven paneli ile bildirimler ve hızlı ayarlar',
            'Modern ve şık bir görünüm sunar',
            'GNOME teknolojilerini kullanır',
            'Budgie Desktop Settings ile özelleştirme',
            'Applet desteği ile genişletilebilir'
        ],
        systemRequirements: {
            minRam: '1GB',
            recommendedRam: '2GB',
            graphics: '3D加速支持'
        },
        customization: [
            { name: 'Budgie Settings', command: 'budgie-desktop-settings', icon: 'fa-cog' },
            { name: 'Raven Settings', command: 'budgie-raven-settings', icon: 'fa-crow' },
            { name: 'Applets', command: 'budgie-applets', icon: 'fa-th' },
            { name: 'Themes', command: 'budgie-theme-manager', icon: 'fa-palette' }
        ]
    }
};

// Common terminal commands
const commonCommands = [
    { command: 'pwd', description: 'Mevcut dizini gösterir', category: 'navigation' },
    { command: 'ls -la', description: 'Dosyaları detaylı listeler', category: 'navigation' },
    { command: 'cd <directory>', description: 'Dizin değiştirir', category: 'navigation' },
    { command: 'mkdir <name>', description: 'Yeni dizin oluşturur', category: 'file-management' },
    { command: 'rm <file>', description: 'Dosya siler', category: 'file-management' },
    { command: 'cp <source> <dest>', description: 'Dosya kopyalar', category: 'file-management' },
    { command: 'mv <source> <dest>', description: 'Dosya taşır veya yeniden adlandırır', category: 'file-management' },
    { command: 'cat <file>', description: 'Dosya içeriğini gösterir', category: 'file-management' },
    { command: 'grep <pattern> <file>', description: 'Dosya içinde arama yapar', category: 'text-processing' },
    { command: 'chmod <permissions> <file>', description: 'Dosya izinlerini değiştirir', category: 'permissions' },
    { command: 'chown <user>:<group> <file>', description: 'Dosya sahibini değiştirir', category: 'permissions' },
    { command: 'top', description: 'Sistem kaynaklarını gösterir', category: 'system-monitoring' },
    { command: 'ps aux', description: 'Çalışan süreçleri listeler', category: 'system-monitoring' },
    { command: 'kill <pid>', description: 'Süreç sonlandırır', category: 'process-management' },
    { command: 'systemctl status <service>', description: 'Servis durumunu gösterir', category: 'services' },
    { command: 'df -h', description: 'Disk kullanımını gösterir', category: 'system-info' },
    { command: 'free -h', description: 'RAM kullanımını gösterir', category: 'system-info' },
    { command: 'uname -a', description: 'Sistem bilgilerini gösterir', category: 'system-info' },
    { command: 'lscpu', description: 'CPU bilgilerini gösterir', category: 'system-info' },
    { command: 'lspci', description: 'PCI cihazlarını listeler', category: 'hardware' },
    { command: 'lsusb', description: 'USB cihazlarını listeler', category: 'hardware' }
];

// Advanced commands
const advancedCommands = [
    { command: 'find <path> -name <pattern>', description: 'Dosya bulma', category: 'search' },
    { command: 'tar -czf archive.tar.gz files/', description: 'Arşiv oluşturma', category: 'archiving' },
    { command: 'tar -xzf archive.tar.gz', description: 'Arşiv çıkarma', category: 'archiving' },
    { command: 'ssh user@host', description: 'SSH bağlantısı', category: 'network' },
    { command: 'rsync -av source/ dest/', description: 'Senkronizasyon', category: 'network' },
    { command: 'curl -O url', description: 'Dosya indirme', category: 'network' },
    { command: 'wget url', description: 'Dosya indirme', category: 'network' },
    { command: 'crontab -e', description: 'Cron düzenleme', category: 'automation' },
    { command: 'alias name="command"', description: 'Alias oluşturma', category: 'customization' },
    { command: 'history | grep command', description: 'Geçmiş arama', category: 'history' }
];

// Function to select distribution
function selectDistribution(distro) {
    selectedDistribution = distro;
    showStep(2);
    updateIndicators(2);
    updateProgressBar(66);
}

// Function to select desktop environment
function selectDesktop(desktop) {
    selectedDesktop = desktop;
    showStep(3);
    updateIndicators(3);
    updateProgressBar(100);
    generateResults();
}

// Function to show specific step
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step-content').forEach(step => {
        step.classList.add('hidden');
    });
    
    // Show selected step
    document.getElementById(`step${stepNumber}`).classList.remove('hidden');
    document.getElementById(`step${stepNumber}`).classList.add('fade-in');
    
    // Hide tips and troubleshooting sections on main screen (Step 1)
    if (stepNumber === 1) {
        // Wait for DOM to be ready, then hide the sections
        setTimeout(() => {
            const tipsSection = document.querySelector('#step3 .bg-gradient-to-br');
            const troubleshootingSection = document.querySelector('#step3 .bg-white');
            
            if (tipsSection && tipsSection.querySelector('#tips-tricks')) {
                tipsSection.style.display = 'none';
            }
            if (troubleshootingSection && troubleshootingSection.querySelector('#troubleshooting')) {
                troubleshootingSection.style.display = 'none';
            }
        }, 100);
    }
    
    // Show tips and troubleshooting sections on results screen (Step 3)
    if (stepNumber === 3) {
        setTimeout(() => {
            const tipsSection = document.querySelector('#step3 .bg-gradient-to-br');
            const troubleshootingSection = document.querySelector('#step3 .bg-white');
            
            if (tipsSection && tipsSection.querySelector('#tips-tricks')) {
                tipsSection.style.display = 'block';
            }
            if (troubleshootingSection && troubleshootingSection.querySelector('#troubleshooting')) {
                troubleshootingSection.style.display = 'block';
            }
        }, 100);
    }
}

// Function to update step indicators
function updateIndicators(currentStep) {
    for (let i = 1; i <= 3; i++) {
        const indicator = document.getElementById(`step${i}-indicator`);
        if (i <= currentStep) {
            indicator.classList.remove('bg-gray-300', 'text-gray-600');
            indicator.classList.add('bg-green-500', 'text-white');
        } else {
            indicator.classList.remove('bg-green-500', 'text-white');
            indicator.classList.add('bg-gray-300', 'text-gray-600');
        }
    }
}

// Function to update progress bar
function updateProgressBar(percentage) {
    const progressBar = document.getElementById('progress-bar');
    progressBar.style.width = percentage + '%';
}

// Function to show tab
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // Reset all tab buttons
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active', 'text-white');
        button.classList.add('bg-gray-200', 'text-gray-700');
    });
    
    // Show selected tab content
    document.getElementById(`content-${tabName}`).classList.remove('hidden');
    
    // Highlight selected tab button
    const selectedButton = document.getElementById(`tab-${tabName}`);
    selectedButton.classList.add('active', 'text-white');
    selectedButton.classList.remove('bg-gray-200', 'text-gray-700');
    
    currentTab = tabName;
}

// Function to generate results
function generateResults() {
    const distro = distributionData[selectedDistribution];
    const desktop = desktopData[selectedDesktop];
    
    // Update selected info
    document.getElementById('selected-distro').textContent = distro.name;
    document.getElementById('selected-desktop').textContent = desktop.name;
    
    // Generate overview tab content
    generateOverviewContent(distro, desktop);
    
    // Generate system tab content
    generateSystemContent(distro, desktop);
    
    // Generate development tab content
    generateDevelopmentContent(distro, desktop);
    
    // Generate gaming tab content
    generateGamingContent(distro, desktop);
    
    // Generate security tab content
    generateSecurityContent(distro, desktop);
    
    // Generate multimedia tab content
    generateMultimediaContent(distro, desktop);
    
    // Generate tips and troubleshooting
    generateTipsAndTroubleshooting(distro, desktop);
    
    // Update statistics
    updateStatistics(distro, desktop);
}

// Function to generate overview content
function generateOverviewContent(distro, desktop) {
    // Distribution info
    const distroInfo = document.getElementById('distro-info');
    distroInfo.innerHTML = `
        <div class="space-y-2">
            <p><strong>Ad:</strong> ${distro.name}</p>
            <p><strong>Paket Yöneticisi:</strong> ${distro.packageManager}</p>
            <p><strong>Temel Aldığı:</strong> ${distro.basedOn}</p>
            <p><strong>Yayın Döngüsü:</strong> ${distro.releaseCycle}</p>
            <p><strong>Mimari:</strong> ${distro.architecture}</p>
            <p><strong>Kernel:</strong> ${distro.kernelVersion}</p>
        </div>
    `;
    
    // Desktop info
    const desktopInfo = document.getElementById('desktop-info');
    desktopInfo.innerHTML = `
        <div class="space-y-2">
            <p><strong>Ad:</strong> ${desktop.name}</p>
            <p><strong>Kısayol Sayısı:</strong> ${desktop.shortcuts.length}</p>
            <p><strong>Min RAM:</strong> ${desktop.systemRequirements.minRam}</p>
            <p><strong>Önerilen RAM:</strong> ${desktop.systemRequirements.recommendedRam}</p>
            <p><strong>Grafik:</strong> ${desktop.systemRequirements.graphics}</p>
        </div>
    `;
    
    // System resources
    const systemResources = document.getElementById('system-resources');
    systemResources.innerHTML = `
        <div class="space-y-2">
            <p><strong>Min RAM:</strong> ${distro.systemRequirements.minRam}</p>
            <p><strong>Önerilen RAM:</strong> ${distro.systemRequirements.recommendedRam}</p>
            <p><strong>Min Disk:</strong> ${distro.systemRequirements.minDisk}</p>
            <p><strong>Önerilen Disk:</strong> ${distro.systemRequirements.recommendedDisk}</p>
            <p><strong>Toplam Uygulama:</strong> ${distro.popularApps.length}</p>
            <p><strong>Geliştirme Araçları:</strong> ${distro.devTools.length}</p>
        </div>
    `;
    
    // Popular apps
    const popularApps = document.getElementById('popular-apps');
    const appsHtml = distro.popularApps.map(app => `
        <div class="app-card bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${app.icon} text-2xl text-blue-500 mr-3"></i>
                <h4 class="font-semibold text-gray-800">${app.name}</h4>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${app.command}</div>
            </div>
            <div class="mt-2">
                <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">${app.category}</span>
            </div>
        </div>
    `).join('');
    
    popularApps.innerHTML = appsHtml;
}

// Function to generate system content
function generateSystemContent(distro, desktop) {
    // System information
    const systemInfo = document.getElementById('system-info');
    systemInfo.innerHTML = `
        <div class="bg-blue-50 p-4 rounded-lg">
            <h4 class="font-semibold text-blue-800 mb-2">Sistem Bilgileri</h4>
            <div class="space-y-1">
                <p><strong>Dağıtım:</strong> ${distro.name} ${distro.kernelVersion}</p>
                <p><strong>Paket Yöneticisi:</strong> ${distro.packageManager}</p>
                <p><strong>Mimari:</strong> ${distro.architecture}</p>
                <p><strong>Yayın Döngüsü:</strong> ${distro.releaseCycle}</p>
            </div>
        </div>
        <div class="bg-green-50 p-4 rounded-lg">
            <h4 class="font-semibold text-green-800 mb-2">Masaüstü Ortamı</h4>
            <div class="space-y-1">
                <p><strong>Ad:</strong> ${desktop.name}</p>
                <p><strong>Min RAM:</strong> ${desktop.systemRequirements.minRam}</p>
                <p><strong>Önerilen RAM:</strong> ${desktop.systemRequirements.recommendedRam}</p>
                <p><strong>Grafik Gereksinim:</strong> ${desktop.systemRequirements.graphics}</p>
            </div>
        </div>
    `;
    
    // Hardware compatibility
    const hardwareCompatibility = document.getElementById('hardware-compatibility');
    hardwareCompatibility.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h4 class="font-semibold text-yellow-800 mb-2">
                    <i class="fas fa-microchip mr-2"></i>İşlemci Uyumluluğu
                </h4>
                <ul class="space-y-1 text-sm">
                    <li>• Intel Core 2 Duo ve üzeri</li>
                    <li>• AMD Athlon 64 ve üzeri</li>
                    <li>• ARM64 (desteklenen modeller)</li>
                </ul>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h4 class="font-semibold text-purple-800 mb-2">
                    <i class="fas fa-desktop mr-2"></i>Ekran Kartı Uyumluluğu
                </h4>
                <ul class="space-y-1 text-sm">
                    <li>• Intel HD Graphics (tüm modeller)</li>
                    <li>• AMD Radeon (HD 5000 serisi ve üzeri)</li>
                    <li>• NVIDIA (GeForce 600 serisi ve üzeri)</li>
                </ul>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                <h4 class="font-semibold text-red-800 mb-2">
                    <i class="fas fa-wifi mr-2"></i>Ağ Donanımı
                </h4>
                <ul class="space-y-1 text-sm">
                    <li>• Ethernet (tüm standart kartlar)</li>
                    <li>• WiFi (Broadcom, Intel, Realtek)</li>
                    <li>• Bluetooth (tüm modern adaptörler)</li>
                </ul>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 class="font-semibold text-green-800 mb-2">
                    <i class="fas fa-hdd mr-2"></i>Depolama
                </h4>
                <ul class="space-y-1 text-sm">
                    <li>• SSD (tüm SATA ve NVMe)</li>
                    <li>• HDD (tüm SATA)</li>
                    <li>• USB 3.0+ (yüksek performans)</li>
                </ul>
            </div>
        </div>
    `;
    
    // Terminal commands
    const terminalCommands = document.getElementById('terminal-commands');
    const updateCommand = `<div class="command">$ ${distro.updateCommand}</div>`;
    const installCommand = `<div class="command">$ ${distro.installCommand}</div>`;
    
    const commandsHtml = [
        ...commonCommands.slice(0, 8),
        ...advancedCommands.slice(0, 5)
    ].map(cmd => 
        `<div class="command">$ ${cmd.command} <span class="text-gray-400"># ${cmd.description}</span></div>`
    ).join('');
    
    terminalCommands.innerHTML = `
        <div class="mb-4">
            <p class="text-yellow-400 mb-2">Sistem güncelleme komutu:</p>
            ${updateCommand}
        </div>
        <div class="mb-4">
            <p class="text-yellow-400 mb-2">Paket kurma komutu:</p>
            ${installCommand}
        </div>
        <div class="mb-4">
            <p class="text-yellow-400 mb-2">Temel komutlar:</p>
            ${commandsHtml}
        </div>
    `;
    
    // Performance optimization
    const performanceTips = document.getElementById('performance-tips');
    performanceTips.innerHTML = `
        <div class="space-y-3">
            <div class="flex items-start">
                <i class="fas fa-rocket text-orange-500 mt-1 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">Sistem Başlangıcı</h4>
                    <p class="text-gray-600 text-sm">Gereksiz servisleri devre dışı bırakarak başlangıcı hızlandırın</p>
                    <div class="terminal text-sm mt-1">
                        <div class="command">$ systemctl disable <service-name></div>
                    </div>
                </div>
            </div>
            <div class="flex items-start">
                <i class="fas fa-memory text-blue-500 mt-1 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">RAM Optimizasyonu</h4>
                    <p class="text-gray-600 text-sm">Swap dosyası oluşturarak bellek yönetimini iyileştirin</p>
                    <div class="terminal text-sm mt-1">
                        <div class="command">$ sudo fallocate -l 2G /swapfile</div>
                        <div class="command">$ sudo chmod 600 /swapfile</div>
                        <div class="command">$ sudo mkswap /swapfile</div>
                        <div class="command">$ sudo swapon /swapfile</div>
                    </div>
                </div>
            </div>
            <div class="flex items-start">
                <i class="fas fa-hdd text-green-500 mt-1 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">Disk Optimizasyonu</h4>
                    <p class="text-gray-600 text-sm">Sistem temizliği ve disk alanı yönetimi</p>
                    <div class="terminal text-sm mt-1">
                        <div class="command">$ ${distro.packageManager} autoremove</div>
                        <div class="command">$ ${distro.packageManager} autoclean</div>
                        <div class="command">$ sudo journalctl --vacuum-time=7d</div>
                    </div>
                </div>
            </div>
            <div class="flex items-start">
                <i class="fas fa-tachometer-alt text-purple-500 mt-1 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">CPU Performansı</h4>
                    <p class="text-gray-600 text-sm">CPU governor ayarları ile performans optimizasyonu</p>
                    <div class="terminal text-sm mt-1">
                        <div class="command">$ sudo cpupower frequency-set -g performance</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Function to generate development content
function generateDevelopmentContent(distro, desktop) {
    // Development tools
    const devTools = document.getElementById('dev-tools');
    const toolsHtml = distro.devTools.map(tool => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${tool.icon} text-2xl text-purple-500 mr-3"></i>
                <h4 class="font-semibold text-gray-800">${tool.name}</h4>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${tool.command}</div>
            </div>
        </div>
    `).join('');
    
    devTools.innerHTML = toolsHtml;
    
    // IDEs and editors
    const idesEditors = document.getElementById('ides-editors');
    const idesHtml = [
        { name: 'Visual Studio Code', command: getVSCodeCommand(distro), icon: 'fa-code', description: 'Modern kod editörü' },
        { name: 'Sublime Text', command: getSublimeCommand(distro), icon: 'fa-file-code', description: 'Hızlı ve hafif editör' },
        { name: 'PyCharm', command: getPyCharmCommand(distro), icon: 'fa-python', description: 'Python IDE' },
        { name: 'IntelliJ IDEA', command: getIdeaCommand(distro), icon: 'fa-java', description: 'Java IDE' },
        { name: 'Eclipse', command: getEclipseCommand(distro), icon: 'fa-code', description: 'Çoklu dil desteği' },
        { name: 'NetBeans', command: getNetBeansCommand(distro), icon: 'fa-code', description: 'Java geliştirme' }
    ].map(ide => `
        <div class="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${ide.icon} text-2xl text-blue-500 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">${ide.name}</h4>
                    <p class="text-sm text-gray-600">${ide.description}</p>
                </div>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${ide.command}</div>
            </div>
        </div>
    `).join('');
    
    idesEditors.innerHTML = idesHtml;
    
    // Version control
    const versionControl = document.getElementById('version-control');
    versionControl.innerHTML = `
        <div class="space-y-4">
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-3">
                    <i class="fas fa-code-branch mr-2"></i>Git Kurulumu ve Yapılandırma
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ ${distro.devTools.find(t => t.name === 'Git').command}</div>
                        <div class="command">$ git config --global user.name "Adınız"</div>
                        <div class="command">$ git config --global user.email "email@example.com"</div>
                    </div>
                </div>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-3">
                    <i class="fas fa-code-branch mr-2"></i>Temel Git Komutları
                </h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div><code>git init</code> - Repository başlatma</div>
                    <div><code>git clone <url></code> - Kopyalama</div>
                    <div><code>git add .</code> - Değişiklikleri ekleme</div>
                    <div><code>git commit -m "mesaj"</code> - Commit yapma</div>
                    <div><code>git push</code> - Gönderme</div>
                    <div><code>git pull</code> - Çekme</div>
                    <div><code>git branch</code> - Branch listesi</div>
                    <div><code>git checkout <branch></code> - Branch değiştirme</div>
                </div>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
                <h4 class="font-semibold text-purple-800 mb-3">
                    <i class="fas fa-code-branch mr-2"></i>GitHub Integration
                </h4>
                <div class="space-y-2">
                    <p class="text-sm text-gray-700">SSH anahtarı oluşturma:</p>
                    <div class="terminal text-sm">
                        <div class="command">$ ssh-keygen -t ed25519 -C "email@example.com"</div>
                        <div class="command">$ eval "$(ssh-agent -s)"</div>
                        <div class="command">$ ssh-add ~/.ssh/id_ed25519</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Containers and virtualization
    const containersVMs = document.getElementById('containers-vms');
    containersVMs.innerHTML = `
        <div class="space-y-4">
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-3">
                    <i class="fab fa-docker mr-2"></i>Docker Kurulumu
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ ${distro.devTools.find(t => t.name === 'Docker').command}</div>
                    <div class="command">$ sudo systemctl start docker</div>
                    <div class="command">$ sudo systemctl enable docker</div>
                    <div class="command">$ sudo usermod -aG docker $USER</div>
                </div>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-3">
                    <i class="fas fa-cube mr-2"></i>Podman Alternatifi
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install podman</div>
                    <div class="command">$ podman run hello-world</div>
                    <div class="command">$ podman ps -a</div>
                </div>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
                <h4 class="font-semibold text-purple-800 mb-3">
                    <i class="fas fa-desktop mr-2"></i>Virtual Machine Kurulumu
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install qemu-kvm libvirt-daemon-system</div>
                    <div class="command">$ sudo ${distro.packageManager} install virt-manager</div>
                    <div class="command">$ sudo systemctl enable libvirtd</div>
                    <div class="command">$ sudo usermod -aG libvirt $USER</div>
                </div>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg">
                <h4 class="font-semibold text-orange-800 mb-3">
                    <i class="fas fa-layer-group mr-2"></i>Vagrant ile Sanal Geliştirme Ortamı
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install vagrant</div>
                    <div class="command">$ vagrant init ubuntu/focal64</div>
                    <div class="command">$ vagrant up</div>
                </div>
            </div>
        </div>
    `;
}

// Function to generate gaming content
function generateGamingContent(distro, desktop) {
    // Gaming platforms
    const gamingPlatforms = document.getElementById('gaming-platforms');
    const platformsHtml = distro.gamingTools.map(platform => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${platform.icon} text-2xl text-purple-500 mr-3"></i>
                <h4 class="font-semibold text-gray-800">${platform.name}</h4>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${platform.command}</div>
            </div>
        </div>
    `).join('');
    
    gamingPlatforms.innerHTML = platformsHtml;
    
    // Game compatibility
    const gameCompatibility = document.getElementById('game-compatibility');
    gameCompatibility.innerHTML = `
        <div class="space-y-4">
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-3">
                    <i class="fas fa-puzzle-piece mr-2"></i>Proton ve Steam Play
                </h4>
                <div class="space-y-2">
                    <p class="text-sm text-gray-700">Steam üzerinden Windows oyunlarını çalıştırma:</p>
                    <ul class="text-sm text-gray-600 space-y-1">
                        <li>• Steam Settings → Steam Play</li>
                        <li>• "Enable Steam Play for supported titles" aktifleştir</li>
                        <li>• "Enable Steam Play for all other titles" aktifleştir</li>
                        <li>• Proton versiyonunu seçin</li>
                    </ul>
                </div>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-3">
                    <i class="fas fa-wine-glass mr-2"></i>Wine Yapılandırması
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ winecfg</div>
                        <div class="command">$ winetricks corefonts vcrun2008 vcrun2010</div>
                        <div class="command">$ wine --version</div>
                    </div>
                </div>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
                <h4 class="font-semibold text-purple-800 mb-3">
                    <i class="fas fa-gamepad mr-2"></i>Lutris ile Oyun Yönetimi
                </h4>
                <div class="space-y-2">
                    <p class="text-sm text-gray-700">Lutris, farklı oyun platformlarını bir arada yönetir:</p>
                    <ul class="text-sm text-gray-600 space-y-1">
                        <li>• Steam, GOG, Epic Games entegrasyonu</li>
                        <li>• Emülatör desteği (Dolphin, PCSX2, vb.)</li>
                        <li>• Otomatik kurulum scriptleri</li>
                        <li>• Performans optimizasyonları</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Gaming performance
    const gamingPerformance = document.getElementById('gaming-performance');
    gamingPerformance.innerHTML = `
        <div class="space-y-4">
            <div class="bg-orange-50 p-4 rounded-lg">
                <h4 class="font-semibold text-orange-800 mb-3">
                    <i class="fas fa-tachometer-alt mr-2"></i>NVIDIA Sürücü Kurulumu
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ubuntu-drivers autoinstall</div>
                    <div class="command">$ sudo nvidia-smi</div>
                    <div class="command">$ nvidia-settings</div>
                </div>
            </div>
            <div class="bg-red-50 p-4 rounded-lg">
                <h4 class="font-semibold text-red-800 mb-3">
                    <i class="fas fa-microchip mr-2"></i>AMD Sürücü Kurulumu
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install mesa-vulkan-drivers</div>
                    <div class="command">$ sudo ${distro.packageManager} install libdrm-amdgpu1</div>
                    <div class="command">$ radeontop</div>
                </div>
            </div>
            <div class="bg-yellow-50 p-4 rounded-lg">
                <h4 class="font-semibold text-yellow-800 mb-3">
                    <i class="fas fa-cogs mr-2"></i>Performans Optimizasyonu
                </h4>
                <div class="space-y-2">
                    <p class="text-sm text-gray-700">Gaming performansını artırmak için:</p>
                    <ul class="text-sm text-gray-600 space-y-1">
                        <li>• GameMode kurulumu: <code>sudo ${distro.packageManager} install gamemode</code></li>
                        <li>• CPU governor ayarı: <code>performance</code> modu</li>
                        <li>• Swap dosyasını devre dışı bırakma</li>
                        <li>• Masaüstü efektlerini kapatma</li>
                        <li>• Oyun modunda çalışan servisleri durdurma</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Function to generate security content
function generateSecurityContent(distro, desktop) {
    // Security tools
    const securityTools = document.getElementById('security-tools');
    const toolsHtml = distro.securityTools.map(tool => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${tool.icon} text-2xl text-red-500 mr-3"></i>
                <h4 class="font-semibold text-gray-800">${tool.name}</h4>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${tool.command}</div>
            </div>
        </div>
    `).join('');
    
    securityTools.innerHTML = toolsHtml;
    
    // Privacy settings
    const privacySettings = document.getElementById('privacy-settings');
    privacySettings.innerHTML = `
        <div class="space-y-4">
            <div class="bg-purple-50 p-4 rounded-lg">
                <h4 class="font-semibold text-purple-800 mb-3">
                    <i class="fas fa-user-secret mr-2"></i>Gizlilik Ayarları
                </h4>
                <div class="space-y-2">
                    <ul class="text-sm text-gray-700 space-y-1">
                        <li>• Konum servislerini devre dışı bırak</li>
                        <li>• Telemetri veri gönderimini durdur</li>
                        <li>• Crash raporlarını kapat</li>
                        <li>• Arama geçmişini temizle</li>
                        <li>• Reklam izleyicileri engelle</li>
                    </ul>
                </div>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-3">
                    <i class="fas fa-key mr-2"></i>Şifreleme
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ sudo cryptsetup luksFormat /dev/sdX</div>
                        <div class="command">$ sudo cryptsetup open /dev/sdX encrypted</div>
                        <div class="command">$ sudo mkfs.ext4 /dev/mapper/encrypted</div>
                    </div>
                </div>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-3">
                    <i class="fas fa-shield-alt mr-2"></i>VPN Kurulumu
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ sudo ${distro.packageManager} install openvpn</div>
                        <div class="command">$ sudo systemctl enable openvpn@client</div>
                        <div class="command">$ sudo systemctl start openvpn@client</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Firewall configuration
    const firewallConfig = document.getElementById('firewall-config');
    firewallConfig.innerHTML = `
        <div class="space-y-4">
            <div class="bg-red-50 p-4 rounded-lg">
                <h4 class="font-semibold text-red-800 mb-3">
                    <i class="fas fa-fire mr-2"></i>UFW (Uncomplicated Firewall)
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ sudo ufw enable</div>
                        <div class="command">$ sudo ufw default deny incoming</div>
                        <div class="command">$ sudo ufw allow ssh</div>
                        <div class="command">$ sudo ufw status</div>
                    </div>
                </div>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg">
                <h4 class="font-semibold text-orange-800 mb-3">
                    <i class="fas fa-fire mr-2"></i>firewalld (Fedora/openSUSE)
                </h4>
                <div class="space-y-2">
                    <div class="terminal text-sm">
                        <div class="command">$ sudo systemctl start firewalld</div>
                        <div class="command">$ sudo firewall-cmd --add-service=ssh --permanent</div>
                        <div class="command">$ sudo firewall-cmd --reload</div>
                    </div>
                </div>
            </div>
            <div class="bg-yellow-50 p-4 rounded-lg">
                <h4 class="font-semibold text-yellow-800 mb-3">
                    <i class="fas fa-shield-alt mr-2"></i>Güvenlik İpuçları
                </h4>
                <div class="space-y-2">
                    <ul class="text-sm text-gray-700 space-y-1">
                        <li>• Sistemi düzenli güncelleyin</li>
                        <li>• Güçlü şifreler kullanın</li>
                        <li>• SSH anahtar tabanlı kimlik doğrulama</li>
                        <li>• Gereksiz servisleri kapatın</li>
                        <li>• Fail2Ban ile brute-force koruması</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Function to generate multimedia content
function generateMultimediaContent(distro, desktop) {
    // Media players
    const mediaPlayers = document.getElementById('media-players');
    const playersHtml = distro.multimediaApps.map(player => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${player.icon} text-2xl text-blue-500 mr-3"></i>
                <h4 class="font-semibold text-gray-800">${player.name}</h4>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${player.command}</div>
            </div>
        </div>
    `).join('');
    
    mediaPlayers.innerHTML = playersHtml;
    
    // Codecs
    const codecs = document.getElementById('codecs');
    codecs.innerHTML = `
        <div class="space-y-4">
            <div class="bg-green-50 p-4 rounded-lg">
                <h4 class="font-semibold text-green-800 mb-3">
                    <i class="fas fa-file-audio mr-2"></i>Ses Codec'leri
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install ffmpeg libavcodec-extra</div>
                    <div class="command">$ sudo ${distro.packageManager} install gstreamer1.0-plugins-ugly</div>
                    <div class="command">$ sudo ${distro.packageManager} install pulseaudio pulseaudio-utils</div>
                </div>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-800 mb-3">
                    <i class="fas fa-file-video mr-2"></i>Video Codec'leri
                </h4>
                <div class="terminal text-sm">
                    <div class="command">$ sudo ${distro.packageManager} install libdvd-pkg</div>
                    <div class="command">$ sudo ${distro.packageManager} install handbrake</div>
                    <div class="command">$ sudo ${distro.packageManager} install vlc-plugin-libva</div>
                </div>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
                <h4 class="font-semibold text-purple-800 mb-3">
                    <i class="fas fa-palette mr-2"></i>Format Desteği
                </h4>
                <div class="space-y-2">
                    <ul class="text-sm text-gray-700 space-y-1">
                        <li>• MP3, FLAC, OGG, WAV (ses)</li>
                        <li>• MP4, AVI, MKV, MOV (video)</li>
                        <li>• H.264, H.265, VP9 (kodek)</li>
                        <li>• DVD, Blu-ray (medya)</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Graphics and design
    const graphicsDesign = document.getElementById('graphics-design');
    const graphicsApps = [
        { name: 'GIMP', command: `sudo ${distro.packageManager} install gimp`, icon: 'fa-image', description: 'Resim düzenleme' },
        { name: 'Krita', command: `sudo ${distro.packageManager} install krita`, icon: 'fa-paint-brush', description: 'Dijital boyama' },
        { name: 'Inkscape', command: `sudo ${distro.packageManager} install inkscape`, icon: 'fa-pen-nib', description: 'Vektör tasarım' },
        { name: 'Blender', command: `sudo ${distro.packageManager} install blender`, icon: 'fa-cube', description: '3D modelleme' },
        { name: 'Scribus', command: `sudo ${distro.packageManager} install scribus`, icon: 'fa-newspaper', description: 'Desktop publishing' },
        { name: 'Darktable', command: `sudo ${distro.packageManager} install darktable`, icon: 'fa-camera', description: 'Fotoğraf düzenleme' }
    ].map(app => `
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
            <div class="flex items-center mb-2">
                <i class="fas ${app.icon} text-2xl text-purple-500 mr-3"></i>
                <div>
                    <h4 class="font-semibold text-gray-800">${app.name}</h4>
                    <p class="text-sm text-gray-600">${app.description}</p>
                </div>
            </div>
            <div class="terminal text-sm">
                <div class="command">$ ${app.command}</div>
            </div>
        </div>
    `).join('');
    
    graphicsDesign.innerHTML = graphicsApps;
}

// Function to generate tips and troubleshooting
function generateTipsAndTroubleshooting(distro, desktop) {
    // Tips and tricks
    const tipsTricks = document.getElementById('tips-tricks');
    const allTips = [
        ...distro.tips.map(tip => ({ type: 'distro', text: tip, icon: 'fa-linux' })),
        ...desktop.shortcuts.map(shortcut => ({ 
            type: 'shortcut', 
            text: `<strong>${shortcut.key}:</strong> ${shortcut.description}`,
            icon: 'fa-keyboard'
        })),
        ...desktop.tips.map(tip => ({ type: 'desktop', text: tip, icon: 'fa-desktop' }))
    ];
    
    const tipsHtml = allTips.map((tip, index) => {
        let bgColor = '';
        
        if (tip.type === 'distro') {
            bgColor = 'bg-blue-50 border-blue-200';
        } else if (tip.type === 'shortcut') {
            bgColor = 'bg-green-50 border-green-200';
        } else {
            bgColor = 'bg-purple-50 border-purple-200';
        }
        
        return `
            <div class="flex items-start p-3 rounded-lg border ${bgColor}">
                <i class="fas ${tip.icon} mt-1 mr-3 text-blue-500"></i>
                <div>${tip.text}</div>
            </div>
        `;
    }).join('');
    
    tipsTricks.innerHTML = tipsHtml;
    
    // Troubleshooting
    const troubleshooting = document.getElementById('troubleshooting');
    const troubleshootingHtml = distro.troubleshooting.map(item => `
        <div class="bg-red-50 p-4 rounded-lg border border-red-200">
            <h4 class="font-semibold text-red-800 mb-2">
                <i class="fas fa-exclamation-triangle mr-2"></i>${item.problem}
            </h4>
            <div class="terminal text-sm">
                <div class="command">$ ${item.solution}</div>
            </div>
        </div>
    `).join('');
    
    troubleshooting.innerHTML = troubleshootingHtml;
}

// Function to update statistics
function updateStatistics(distro, desktop) {
    const totalCommands = commonCommands.length + advancedCommands.length + 10;
    const totalApps = distro.popularApps.length + distro.devTools.length + distro.gamingTools.length + distro.securityTools.length + distro.multimediaApps.length;
    const totalTips = distro.tips.length + desktop.shortcuts.length + desktop.tips.length + distro.troubleshooting.length;
    const compatibilityScore = calculateCompatibilityScore(distro, desktop);
    
    document.getElementById('total-commands').textContent = totalCommands;
    document.getElementById('total-apps').textContent = totalApps;
    document.getElementById('total-tips').textContent = totalTips;
    document.getElementById('compatibility-score').textContent = compatibilityScore + '%';
}

// Function to calculate compatibility score
function calculateCompatibilityScore(distro, desktop) {
    let score = 85; // Base score
    
    // Distribution stability bonus
    if (distro.name === 'Debian' || distro.name === 'Ubuntu LTS') score += 10;
    if (distro.name === 'Ubuntu' || distro.name === 'Linux Mint') score += 5;
    
    // Desktop environment compatibility
    if (desktop.name === 'GNOME' || desktop.name === 'KDE Plasma') score += 3;
    if (desktop.name === 'XFCE' || desktop.name === 'MATE') score += 2;
    
    // Package management bonus
    if (distro.packageManager === 'apt') score += 2;
    
    return Math.min(score, 100);
}

// Helper functions for IDE commands
function getVSCodeCommand(distro) {
    if (distro.name === 'Ubuntu' || distro.name === 'Linux Mint') {
        return 'sudo snap install code --classic';
    } else if (distro.name === 'Fedora') {
        return 'sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc && sudo dnf install code';
    } else if (distro.name === 'Arch') {
        return 'yay -S visual-studio-code-bin';
    } else {
        return `sudo ${distro.packageManager} install code`;
    }
}

function getSublimeCommand(distro) {
    if (distro.name === 'Ubuntu' || distro.name === 'Linux Mint') {
        return 'wget -qO - https://download.sublimetext.com/sublimehq-pub.gpg | sudo apt-key add - && sudo apt install apt-transport-https && echo "deb https://download.sublimetext.com/ apt/stable/" | sudo tee /etc/apt/sources.list.d/sublime-text.list && sudo apt update && sudo apt install sublime-text';
    } else {
        return `sudo ${distro.packageManager} install sublime-text`;
    }
}

function getPyCharmCommand(distro) {
    if (distro.name === 'Ubuntu' || distro.name === 'Linux Mint') {
        return 'sudo snap install pycharm-community --classic';
    } else if (distro.name === 'Arch') {
        return 'yay -S pycharm-community-edition';
    } else {
        return `sudo ${distro.packageManager} install pycharm-community`;
    }
}

function getIdeaCommand(distro) {
    if (distro.name === 'Ubuntu' || distro.name === 'Linux Mint') {
        return 'sudo snap install intellij-idea-community --classic';
    } else if (distro.name === 'Arch') {
        return 'yay -S intellij-idea-community-edition';
    } else {
        return `sudo ${distro.packageManager} install intellij-idea-community`;
    }
}

function getEclipseCommand(distro) {
    return `sudo ${distro.packageManager} install eclipse`;
}

function getNetBeansCommand(distro) {
    return `sudo ${distro.packageManager} install netbeans`;
}

// Additional functions
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    // Additional dark mode logic can be added here
}

function showInfo() {
    alert('Linux Kılavuzu v2.0\n\nBu kılavuz size özel Linux deneyimi sunar.\nSeçtiğiniz dağıtım ve masaüstü ortamına göre özelleştirilmiş bilgiler içerir.');
}

function exportGuide() {
    // Export functionality would be implemented here
    alert('PDF dışa aktarma özelliği yakında eklenecek!');
}

function shareGuide() {
    // Share functionality would be implemented here
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('Kılavuz linki panoya kopyalandı!');
}

function printGuide() {
    window.print();
}

// Function to reset selection
function resetSelection() {
    selectedDistribution = '';
    selectedDesktop = '';
    currentTab = 'overview';
    showStep(1);
    updateIndicators(1);
    updateProgressBar(33);
}


// Simple info function
function showInfo() {
    const info = `
Linux Kılavuzu v2.0

Özellikler:
• 6 Linux dağıtımı desteği
• 6 masaüstü ortamı desteği
• 50+ terminal komutu
• 100+ uygulama önerisi
• Karanlık/Açık mod desteği

Geliştirici: Cascade AI
Sürüm: 2.0.0
    `;
    
    alert(info);
}

// Simple initialize function
document.addEventListener('DOMContentLoaded', function() {
    showStep(1);
    updateIndicators(1);
    updateProgressBar(33);
});
