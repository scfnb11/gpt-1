FROM node:22-alpine@sha256:83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400
WORKDIR /app
COPY --chmod=0444 job.cjs storage.cjs sales.cjs xlsx.cjs SheetJS-LICENSE.txt ./
USER node
ENTRYPOINT ["node","job.cjs"]
