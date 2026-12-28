import {expect} from 'vitest'
import { ObjectId } from 'mongodb'

export const originalURLData = "https://g1.globo.com/rj/rio-de-janeiro/noticia/2026/12/27/incendio-atinge-loja-no-meier.ghtml"

export const shortURLData = "https://tinyurl.com/dj2ujk3d"

export const expectResponseDocument = {

  _id: expect.any(ObjectId),
  originalURL: originalURLData,
  shortURL: shortURLData,
  createdAt: expect.any(Date)   

}