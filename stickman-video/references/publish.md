# Publishing to YouTube

## The channel

- Name: **Weirdly True** · handle **@WeirdlyTrueHQ** · channel ID `UCHNwiXK-ABmTa8kzYyC1gcg`
- Until the user saves the rename in YouTube Studio, vidIQ may still list it under its old name (MetalMusic, @metalmusic4922). Check the ID, not the name. If the name still looks old, tell the user before posting.
- Already published: Garry Hoy long (https://www.youtube.com/watch?v=RaXJHhAivek) and Short (https://www.youtube.com/watch?v=IxDaxTDLpEk), December 2026.
- Cactus (David Grundman) long "He Shot a Cactus. The Cactus Won." (https://www.youtube.com/watch?v=IjYwo4oTo40) and Short "Why you never shoot a saguaro" (https://www.youtube.com/watch?v=4ROsq-HJgoM), 7 Dec 2026.
- Molasses Flood long "A Wave of Syrup Killed 21 People. Nobody Looked Up." (https://www.youtube.com/watch?v=sDQhzllz02g) and Short "Killed by molasses" (https://www.youtube.com/watch?v=mhOc70CllX8), 9 Dec 2026.
- vidIQ listed the handle as @weirdlytruefiles in Dec 2026; the channel ID is what counts.
- To link a Short to its long video: publish the long one first, then put its URL on the Short description's second line ("Full story: <url>"). vidIQ cannot post a new top-level comment (only replies), so a pinned comment is the user's to add in YouTube Studio.

## Custom thumbnails

- Create and save a separate cover for every long video (16:9) and Short (9:16) as JPG or PNG. Render a composed Remotion still or assemble existing episode art on the free plan; do not pay for generation or scoring. Check the image at phone size: one clear subject, readable text if used, and no gore, invented evidence, misleading imagery, or unlicensed assets.
- Import each image with `vidiq_upload_image` (or reuse its existing vidIQ image ID) and set the matching YouTube draft's `thumbnailImageId` when supported. Include the exact image in the draft shown for approval.
- If vidIQ cannot apply the image, use [YouTube Studio on desktop](https://support.google.com/youtube/answer/72431?hl=en) if the verified channel exposes custom thumbnail upload for that video. If the Short only offers frame selection, choose an approved frame from the Short and log that fallback. If phone verification or a missing control blocks the thumbnail, keep the file and report the blocker instead of silently accepting the default.
- After upload, confirm the chosen cover on each video's YouTube Studio details page or via reliable readback. Record the local image path and applied or pending status in `production-log.md`. Do not mark the case complete while either cover is pending.

## Flow (vidIQ tools)

1. `vidiq_social_account_list` with platform YOUTUBE: find the channel and check `canPublish`. If it's empty, call `vidiq_connect_youtube_channel`, give the user the link, and tell them to tick every permission box on Google's screen.
2. `vidiq_video_upload` with `localFile` (absolute path, exact byte size from `wc -c`, `video/mp4`). It returns a shell command: run it exactly as given (the 200 MB long video takes a few minutes), then call `vidiq_video_upload` with the `uploadId` until the status is `ready`.
3. `vidiq_social_post_draft_create`: one draft per video (long and Short are separate posts). Set `title`, `text` (the description), `tags`, `categoryId` 27 (Education), and `privacyStatus` **only as the user chose**: public, unlisted, or scheduled with `publishAt`. Never pick visibility yourself.
4. Show the user the full draft (account, title, description, tags, thumbnail, visibility, time, cost) and wait for an explicit yes. The request to "upload" isn't approval of text you wrote. To change something, use `vidiq_social_post_draft_update` on the same postId; that gives a new revision, which needs a new yes.
5. `vidiq_social_post_publish` with the postId and the latest revision.
6. `vidiq_social_post_status` every ~10 seconds until `completed`, then give the user the `postUrl`s.
7. Afterward, suggest linking the Short to the full video in YouTube Studio ("Related video"). The API can't do it.

## Limits

- Free vidIQ plan: **3 YouTube uploads a day**, resetting at midnight Pacific (10:00 Israel time). Uploading, drafting and publishing cost no credits.
- Paid tools (`vidiq_score_title`, `vidiq_generate_titles`, keyword research) cost credits. The account ran out of credits in December 2026. If a call fails with "Not enough credits", stop calling paid tools, tell the user, and judge titles yourself using the rules below.

## Titles

What the user picked over the first drafts: short, natural, a paradox that makes you want to know how.

- Long: **"He Was Right About the Glass. That's What Killed Him."**, chosen over "He Ran Into a Window to Prove It Was Safe. The Glass Never Broke." (too long, cut off on phones).
- Short: **"The glass held. He didn't."**, chosen over "He Ran at the Window One More Time... #shorts" (forced "...", and #shorts isn't needed in the title).

Rules:
- Under ~60 characters so it isn't cut off on mobile; Shorts even shorter (3 to 7 words).
- Sound like a person telling a friend, not a headline: no "SHOCKING", "You Won't Believe", all caps or emoji. Run it past the `humanizer` skill.
- Raise a question, don't answer it. Don't give away the death if the story builds to it.
- The title and the thumbnail say different things: one the situation, the other the feeling.
- Write 3 options per video, give your pick and why, and let the user choose.

## Descriptions

Long video:
1. Two hook lines (they show under the video): place, year, the setup, the question.
2. One line on what the video covers.
3. The comments question from the end of the script.
4. Honesty note: facts checked against sources, newspapers shown are reconstructions.
5. Photo credits: every photo used, from `public/<case>/photos/CREDITS.txt` (title, author, license). The CC BY / BY-SA licenses require this.
6. 2 or 3 hashtags.

Short: one hook line, "Full story on the channel.", the comments question, `#shorts` plus 2 hashtags.

Tags: the person's name, the place, "true story", "weird deaths", "strange history", and the case's own keywords.
