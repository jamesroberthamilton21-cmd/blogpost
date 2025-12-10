
  # Generate Blog Post Page

  This is a code bundle for Generate Blog Post Page. The original project is available at https://www.figma.com/design/04wfHnI7yw11bhJ2UbynwU/Generate-Blog-Post-Page.

  ## Running the code

  1. Run `npm i` to install the dependencies.

  2. Start the local API server (for the admin panel):
     ```
     npm run server
     ```
     The server will run on http://localhost:3001

  3. In a separate terminal, start the development server:
     ```
     npm run dev
     ```
     The React app will run on http://localhost:5173

  ## Features

  - **Blog List**: View all published blog posts
  - **Blog Post Detail**: Read individual blog posts
  - **Admin Panel**: Create, edit, and manage blog posts
    - Navigate to the "Admin" tab to access the admin panel
    - You can create new posts with title, content, category, etc.
    - Edit existing posts
    - Delete posts with confirmation
    - Posts are stored locally in the development server

  ## Admin Panel Usage

  1. Click on the "Admin" tab in the navigation
  2. Click "Create New Post" or the "+" button to add a new post
  3. Fill in the form fields:
     - **Title** (required): The blog post title
     - **Excerpt**: Brief description
     - **Content** (required): The main blog post content
     - **Category**: Post category (e.g., "Freelancing Tips")
     - **Read Time**: Reading time estimate (e.g., "5 min")
     - **Image URL**: URL to featured image
  4. Click "Create Post" to save
  5. Use the edit and delete buttons on existing posts to manage them

  ## Notes

  - For development, the admin panel uses a local Express server with in-memory storage
  - To deploy production, you'll need to deploy the Supabase Edge Function in `src/supabase/functions/server/index.tsx`
  - The local server includes a sample blog post to get started
