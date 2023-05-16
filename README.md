# MusiGuess

The game where you guess the music from scrambled lyrics, made by Daniel, Mark, Andrew and Ben for the 2023 Eureka hackathon.

To run you need to have the latest version of node and npm installed, npx is not needed though it was used to create the project.

You can then run the following commands to get the site up:

```bash
npm install
npm run dev
```

If you do want to for whatever reason continue this you will need prettier and eslint installed globally.

You should also use components in separate files and update naming schemes for the api...

Regardless you will need to follow spotifys auth flow and replace the appropriate global vars in `getPlaylist.ts` for the api to work properly.
