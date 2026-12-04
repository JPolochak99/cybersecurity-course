export type Check = { q: string; options: string[]; answer: number; why: string };
export type Lesson = { slug: string; id: string; title: string; nav: string; blurb: string; intro: string;
  objectives?: string[]; sections: { h: string; p: string; example?: string }[]; check: Check; summary: string };

export const LESSONS: Lesson[] = [
{ slug:"introduction", id:"intro", title:"Introduction to Cybersecurity", nav:"Introduction", blurb:"What cybersecurity is and why it matters.",
 intro:"Cybersecurity is the practice of protecting systems, networks, and information from digital threats.",
 objectives:["Identify at least three common threats, including phishing, malware, and ransomware.","Recognize suspicious emails, links, and attachments.","Explain why strong passwords and two-factor authentication matter.","Identify basic ways to protect personal information online.","Apply basic cybersecurity practices to real-world situations."],
 sections:[
 {h:"Why it matters",p:"Your bank, email, photos, and school records are all digital. Attackers target them for money, identity theft, or disruption. Organizations hold even more sensitive data, so one mistake can affect thousands of people.",example:"A single employee clicking a fake invoice link can expose a whole company's customer list."},
 {h:"The CIA Triad",p:"Confidentiality: only authorized people can see data. Integrity: data is accurate and unaltered. Availability: systems and data are accessible when needed.",example:"Ransomware attacks availability; a stolen password attacks confidentiality; a tampered grade record attacks integrity."}],
 check:{q:"A hospital's records are locked by attackers so staff cannot open them. Which CIA principle is attacked most directly?",options:["Confidentiality","Integrity","Availability"],answer:2,why:"Locking records stops authorized staff from accessing them, which is an availability attack."},
 summary:"Cybersecurity protects information. The CIA Triad (confidentiality, integrity, availability) is the foundation." },
{ slug:"threats", id:"threats", title:"Understanding Cybersecurity Threats", nav:"Cybersecurity Threats", blurb:"Phishing, malware, ransomware, and more.",
 intro:"Knowing how common attacks work is the first step to avoiding them. Open each card, then try the scenario.",
 sections:[
 {h:"Phishing",p:"Fake messages that trick you into revealing information or clicking harmful links. Protect yourself: check the sender address, hover over links, and never enter credentials from an email link.",example:"“Your account is locked. Verify now: secure-bank-login.example.” The domain does not match your bank."},
 {h:"Malware",p:"Malicious software such as viruses, spyware, and trojans. It often arrives through downloads or attachments. Protect yourself: install software from official sources and keep antivirus on.",example:"A free “PDF converter” that quietly installs a keylogger."},
 {h:"Ransomware",p:"Malware that encrypts your files and demands payment. Protect yourself: keep offline backups, update software, and avoid unknown attachments.",example:"A school's files are encrypted and a payment demand appears."},
 {h:"Social engineering",p:"Manipulating people rather than computers, using urgency, authority, or trust. Protect yourself: slow down and verify requests through a separate channel.",example:"A caller claiming to be IT support asks for your password."},
 {h:"Brute-force attacks",p:"Software guesses passwords repeatedly until one works. Protect yourself: use long, unique passwords and two-factor authentication.",example:"A bot tries thousands of common passwords against one account."},
 {h:"SQL injection",p:"Attackers type database commands into a website form to read or change data. It is mainly a website-builder issue; users benefit when sites validate input and when they use reputable services.",example:"Entering code in a login box to trick a poorly built site into revealing records."}],
 check:{q:"An email says your package is held and asks you to pay a small fee at a link. What is the best response?",options:["Click the link quickly before it expires","Go to the carrier's official site yourself to check","Reply with your card details"],answer:1,why:"Urgency is a phishing sign. Verify through a trusted channel you open yourself."},
 summary:"Most attacks rely on tricking people. Pause, verify, and keep software and backups current." },
{ slug:"accounts", id:"accounts", title:"Protecting Your Accounts", nav:"Account Security", blurb:"Passwords, managers, and 2FA.",
 intro:"Your accounts are the front door to your digital life. Use the strength checker below; nothing you type is stored or sent.",
 sections:[
 {h:"Strong passwords",p:"Length matters most. Use a passphrase of 14+ characters, such as four unrelated words, and avoid names, dates, and common patterns."},
 {h:"Never reuse passwords",p:"When one site is breached, attackers try the same login everywhere (credential stuffing). Unique passwords contain the damage."},
 {h:"Password managers",p:"A manager creates and remembers unique passwords for you, so you only memorize one strong master passphrase."},
 {h:"2FA and MFA",p:"Two-factor (2FA) adds a second proof, like a code or app prompt. Multi-factor (MFA) means two or more factors: something you know, have, or are. Authenticator apps beat SMS codes."},
 {h:"Secure account recovery",p:"Set a recovery email you control, save backup codes offline, and be wary of unexpected reset emails you did not request."}],
 check:{q:"Which protects an account best?",options:["A clever password reused on all sites","A unique passphrase plus an authenticator app","Sharing the password with a friend for backup"],answer:1,why:"Unique, long credentials plus a second factor stop most account takeovers."},
 summary:"Use unique long passphrases, a password manager, and MFA everywhere it is offered." },
{ slug:"online-safety", id:"safety", title:"Staying Safe Online", nav:"Online Safety", blurb:"Browsing, Wi-Fi, updates, and backups.",
 intro:"Good habits and a few tools protect you every day.",
 sections:[
 {h:"Safe browsing and HTTPS",p:"HTTPS encrypts data between you and a site (using TLS) so others on the network cannot read it. The padlock shows encryption, not that a site is trustworthy."},
 {h:"Public Wi-Fi and VPNs",p:"Open networks can be monitored or imitated. A VPN encrypts your traffic through a secure tunnel. Avoid banking on public Wi-Fi."},
 {h:"Firewalls, antivirus, and updates",p:"Firewalls filter network traffic by rules. Antivirus detects malware. Updates patch known flaws, so enable automatic updates."},
 {h:"Backups and personal information",p:"Follow 3-2-1: three copies, two media types, one offsite. Share the minimum personal information and review privacy settings.",example:"Your laptop is lost, but a cloud backup restores your coursework."}],
 check:{q:"You are at a café on free Wi-Fi and need to check your bank. Best choice?",options:["Use the free Wi-Fi as normal","Use your phone's mobile data or a trusted VPN","Disable your firewall to connect faster"],answer:1,why:"Mobile data or a VPN avoids exposing traffic on an untrusted network."},
 summary:"Use HTTPS, avoid risky networks, update, back up, and share less." }];

export const QUIZ: Check[] = [
{q:"What is the primary purpose of cybersecurity?",options:["To improve computer performance","To protect systems, networks, and information from digital threats","To increase internet speeds"],answer:1,why:"Cybersecurity protects systems, networks, and information from digital threats."},
{q:"Which of the following is an example of phishing?",options:["Receiving a fake email asking you to verify your bank account","Installing a legitimate software update","Creating a new password"],answer:0,why:"Phishing uses fake messages to trick you into giving up information."},
{q:"What is the best way to protect your online accounts?",options:["Use the same password everywhere","Share passwords with trusted friends","Use strong, unique passwords and enable two-factor authentication"],answer:2,why:"Unique passwords and 2FA greatly reduce takeover risk."},
{q:"What does a firewall do?",options:["Filters network traffic based on security rules","Automatically backs up files","Increases computer storage"],answer:0,why:"A firewall allows or blocks traffic according to rules."},
{q:"What should you do if you receive a suspicious email attachment?",options:["Open it to see what it contains","Avoid opening it and verify the sender","Forward it to other people"],answer:1,why:"Attachments can carry malware; verify the sender another way first."},
{q:"What does ransomware do?",options:["Speeds up your computer","Encrypts your files and demands payment","Blocks pop-up ads"],answer:1,why:"Ransomware locks files and demands a ransom. Offline backups are the best defense."},
{q:"What does HTTPS (using TLS) provide?",options:["Encrypts data between your browser and the website","Guarantees a website is honest","Removes all malware from a site"],answer:0,why:"TLS encrypts the connection, but an HTTPS site can still be malicious."},
{q:"Why should you install software updates promptly?",options:["They patch known security flaws","They make the screen brighter","They delete old files"],answer:0,why:"Updates fix vulnerabilities attackers actively exploit."},
{q:"Which is the safest choice on public Wi-Fi?",options:["Log in to banking directly","Use a VPN or mobile data for sensitive tasks","Share files with nearby devices"],answer:1,why:"A VPN or mobile data protects traffic from others on the network."},
{q:"How does two-factor authentication help?",options:["It requires a second proof of identity beyond the password","It makes passwords unnecessary","It prevents all phishing"],answer:0,why:"Even if a password is stolen, the attacker still lacks the second factor."}];
