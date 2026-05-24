require('dotenv').config({ path: '.env.local' }); const { prisma } = require('./lib/prisma.ts'); async function main() { console.log(await prisma.user.findMany()); } main();
