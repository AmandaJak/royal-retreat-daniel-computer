/**
 * Daniel's Fake Computer - Murder Mystery Game
 * Konfiguration og logik
 */

// --- KONFIGURATION (Her kan du nemt ændre indstillingerne) ---
const CONFIG = {
    loginPassword: "password123", // Password til låseskærmen
    archivePassword: "geheim",      // Password til den låste mappe "Archive"
    userName: "D1NI5L",
    profilePic: "assets/profile/daniel_profile.png",
};

// --- FILSYSTEM (Data-struktur for mapper og filer) ---
const FILESYSTEM = {
    "Receipts": {
        type: "folder",
        icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png", // Folder icon
        content: [
            { name: "anne_amalie1.png", type: "image", src: "assets/receipts/anne_amalie1.png" },
            { name: "anne_amalie2.png", type: "image", src: "assets/receipts/anne_amalie2.png" },
            { name: "jens_soren.png", type: "image", src: "assets/receipts/jens_soren.png" },
            { name: "jens_soren_mobilepay.png", type: "image", src: "assets/receipts/jens_soren_mobilepay.png" },
            { name: "farah_jens1.png", type: "image", src: "assets/receipts/farah_unknown1.png" },
            { name: "farah_jens2.png", type: "image", src: "assets/receipts/farah_unknown2.png" },
            { name: "farah_jens3.png", type: "image", src: "assets/receipts/farah_unknown3.png" },
            { name: "notes.txt", type: "text", content: "Det er utroligt, hvad folk efterlader af digitale spor, når de tror, ingen kigger. Anne Amalie er særligt uforsigtig. Jens Søren er bare... forudsigelig. Farah er en udfordring, men alle har en pris. Eller en hemmelighed." },
            { name: "Archive", type: "locked-folder", password: CONFIG.archivePassword, content: [
                { name: "blueprint.png", type: "image", src: "assets/receipts/blueprint.png" },
                { name: "transaction_log.txt", type: "text", content: "Overførsel modtaget. Kilden er stadig anonym. Projektet kører planmæssigt. Ingen skal vide, hvem der reelt betaler gildet." },
                { name: "contacts.txt", type: "text", content: "Husk: Slet samtalen med 'Skyggen' efter læsning." }
            ]}
        ]
    },
    "Noter": {
        type: "folder",
        icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png",
        content: [
            { name: "to_do.txt", type: "text", content: "1. Bestil mere espresso (den gode fra Milano).\n2. Tjek op på Annes seneste 'investering'.\n3. Slet browserhistorik.\n4. Virk overrasket til middagen i aften." },
            { name: "ideas.txt", type: "text", content: "Måske skulle man starte en podcast om 'Digital Hygiejne'. Ironien ville være fantastisk." }
        ]
    },
    "Billeder": {
        type: "folder",
        icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png",
        content: [
            { name: "vacation.jpg", type: "image", src: "assets/images/vacation.jpg" },
            { name: "office.jpg", type: "image", src: "assets/images/office.jpg" }
        ]
    },
    "Papirkurv": {
        type: "folder",
        icon: "https://cdn-icons-png.flaticon.com/512/11329/11329073.png", // Trash icon
        content: [] // Tom for nu
    },
    "Downloads": {
        type: "folder",
        icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png",
        content: [
            { name: "manual.pdf", type: "text", content: "Brugervejledning til kryptering. (For kedelig til at læse færdig)." }
        ]
    }
};

// --- DOM ELEMENTER ---
const lockScreen = document.getElementById('lock-screen');
const desktop = document.getElementById('desktop');
const loginBtn = document.getElementById('login-btn');
const loginInput = document.getElementById('login-password');
const loginError = document.getElementById('login-error');
const desktopIcons = document.getElementById('desktop-icons');
const windowContainer = document.getElementById('window-container');
const windowTitle = document.getElementById('window-title');
const windowContent = document.getElementById('window-content');
const windowCloseBtn = document.getElementById('window-close-btn');

// Password Modal
const passwordModal = document.getElementById('password-modal');
const modalInput = document.getElementById('modal-password-input');
const modalConfirm = document.getElementById('modal-confirm');
const modalCancel = document.getElementById('modal-cancel');
const modalError = document.getElementById('modal-error');

let currentLockedItem = null;

// --- LOGIK ---

// Login funktion
function attemptLogin() {
    if (loginInput.value === CONFIG.loginPassword) {
        lockScreen.style.opacity = '0';
        setTimeout(() => {
            lockScreen.classList.add('hidden');
            desktop.classList.remove('hidden');
            renderDesktopIcons();
        }, 500);
    } else {
        loginError.style.display = 'block';
        loginInput.value = '';
        loginInput.focus();
    }
}

loginBtn.addEventListener('click', attemptLogin);
loginInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') attemptLogin();
});

// Render ikoner på skrivebordet
function renderDesktopIcons() {
    desktopIcons.innerHTML = '';
    for (const [name, data] of Object.entries(FILESYSTEM)) {
        const iconDiv = document.createElement('div');
        iconDiv.className = 'icon';
        iconDiv.innerHTML = `
            <img src="${data.icon}" alt="${name}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3767/3767084.png'">
            <span>${name}</span>
        `;
        iconDiv.onclick = () => openFolder(name, data.content);
        desktopIcons.appendChild(iconDiv);
    }
}

// Åbn en mappe
function openFolder(title, content) {
    windowTitle.innerText = title;
    renderFolderContent(content);
    windowContainer.classList.remove('hidden');
}

// Render indholdet af en mappe
function renderFolderContent(content) {
    windowContent.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'folder-grid';

    content.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'file-item';
        
        let iconSrc = "https://cdn-icons-png.flaticon.com/512/3767/3767084.png"; // Default folder
        if (item.type === 'image') iconSrc = "https://cdn-icons-png.flaticon.com/512/3342/3342137.png";
        if (item.type === 'text') iconSrc = "https://cdn-icons-png.flaticon.com/512/2991/2991108.png";
        if (item.type === 'locked-folder') iconSrc = "https://cdn-icons-png.flaticon.com/512/2889/2889676.png";

        itemDiv.innerHTML = `
            <img src="${iconSrc}" alt="${item.name}">
            <span>${item.name}</span>
        `;
        
        itemDiv.onclick = () => handleFileClick(item);
        grid.appendChild(itemDiv);
    });

    windowContent.appendChild(grid);
}

// Håndter klik på filer/mapper
function handleFileClick(item) {
    if (item.type === 'folder') {
        renderFolderContent(item.content);
        windowTitle.innerText = item.name;
    } else if (item.type === 'locked-folder') {
        openPasswordModal(item);
    } else if (item.type === 'text') {
        showTextFile(item);
    } else if (item.type === 'image') {
        showImageFile(item);
    }
}

// Vis tekstfil
function showTextFile(item) {
    windowContent.innerHTML = `
        <div class="text-viewer">${item.content}</div>
        <button class="back-btn" onclick="goBackToFolder()">Tilbage</button>
    `;
    windowTitle.innerText = item.name;
}

// Vis billedfil
function showImageFile(item) {
    windowContent.innerHTML = `
        <div class="image-viewer">
            <img src="${item.src}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${item.name}'">
        </div>
        <button class="back-btn" onclick="goBackToFolder()">Tilbage</button>
    `;
    windowTitle.innerText = item.name;
}

// "Tilbage" knap logik
function goBackToFolder() {
    // Da vi kun har ét niveau af vinduer ad gangen, åbner vi bare den aktuelle hovedmappe igen
    // For en mere avanceret løsning kunne vi gemme historikken
    const currentTitle = windowTitle.innerText;
    // Hvis vi er inde i en fil, find ud af hvilken mappe vi var i.
    // Men for simpelhedens skyld, lad os bare lukke visningen og lade brugeren genåbne mappen.
    // Eller vi kan gemme den sidste mappe-data.
    renderDesktopIcons(); // Genindlæs skrivebordet (simpelt)
    // Faktisk er det bedre at bare genindlæse den mappe man var i.
    // Her er en simpel måde at finde mappen igen:
    for (const [name, data] of Object.entries(FILESYSTEM)) {
        if (data.content.some(i => i.name === currentTitle) || name === currentTitle) {
             renderFolderContent(data.content);
             windowTitle.innerText = name;
             return;
        }
        // Tjek også Archive (subfolder)
        if (data.content.some(i => i.type === 'locked-folder' && i.content.some(sub => sub.name === currentTitle))) {
            const archive = data.content.find(i => i.name === 'Archive');
            renderFolderContent(archive.content);
            windowTitle.innerText = 'Archive';
            return;
        }
    }
}

// Password Modal Logik
function openPasswordModal(item) {
    currentLockedItem = item;
    passwordModal.classList.remove('hidden');
    modalInput.value = '';
    modalInput.focus();
    modalError.style.display = 'none';
}

modalConfirm.onclick = () => {
    if (modalInput.value === currentLockedItem.password) {
        passwordModal.classList.add('hidden');
        renderFolderContent(currentLockedItem.content);
        windowTitle.innerText = currentLockedItem.name;
    } else {
        modalError.style.display = 'block';
        modalInput.value = '';
    }
};

modalCancel.onclick = () => {
    passwordModal.classList.add('hidden');
};

// Luk vindue
windowCloseBtn.onclick = () => {
    windowContainer.classList.add('hidden');
};

// Style for tilbage knap (dynamisk tilføjet her for enkelhed)
const style = document.createElement('style');
style.textContent = `
    .back-btn {
        margin-top: 20px;
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.2);
        color: white;
        padding: 5px 15px;
        border-radius: 4px;
        cursor: pointer;
    }
    .back-btn:hover {
        background: rgba(255,255,255,0.2);
    }
`;
document.head.appendChild(style);
