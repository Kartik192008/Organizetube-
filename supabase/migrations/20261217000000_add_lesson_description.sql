/*
# Add video description to lessons

1. Modified Tables
- `lessons`
  - `description` (text, nullable): video description from YouTube

2. Security
- No policy or grant changes. Existing public access rules on `lessons` already cover new columns.

3. Important notes
- Existing rows will have null description until re-imported.
*/

ALTER TABLE lessons ADD COLUMN IF NOT EXISTS description text;