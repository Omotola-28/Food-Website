BURGERBYTE - RESPONSIVE PROJECT

This folder contains the updated BurgerByte website.

OPEN IN VISUAL STUDIO CODE
1. Open Visual Studio Code.
2. Select File > Open Folder.
3. Choose the BurgerByte-Responsive folder.
4. Open register.html directly, or use Live Server for the best local preview.

ENTRY FLOW
- First-time visitors who open index.html are sent to register.html.
- After registration, they are sent to login.html.
- After a successful login, they are sent to the homepage.
- Returning visitors who are not logged in are sent to login.html.

NOTES
- Existing HTML pages, scripts, styles, and image assets have been retained.
- Image paths were checked against the supplied project assets.
- The layouts have been adjusted for mobile and tablet widths, with horizontal overflow prevented.
- Product/cart images use contain sizing so the full image is visible.
- This is a front-end demonstration using browser localStorage; account data is not stored on a secure server.


ADMIN ACCESS
The admin dashboard is configured to recognize only:
omotolaadebola30@gmail.com

Sign in using that email address to be sent to admin.html. Other signed-in
customers will not see the Admin navigation link, and direct visits to
admin.html are redirected.

IMPORTANT SECURITY LIMITATION
This project is hosted as a static GitHub Pages website and uses browser
localStorage. The email check is a front-end demonstration only. It is not
secure authentication and must not be used to protect real customer or order
data. Production admin access requires a backend with server-side
authentication and authorization.
