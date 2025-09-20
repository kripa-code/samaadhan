import request from "supertest";
import app from "../src/app.js";
import mongoose from "mongoose";
import Post from "../src/models/Post";

beforeAll(async () => {
  await mongoose.connect("mongodb://localhost:27017/post-api-test");
  await Post.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("POST /posts", () => {
  it("should create a new post", async () => {
    const res = await request(app).post("/posts").send({
      title: "Test Post",
      description: "This is a test post",
      location: { lat: 12.34, lng: 56.78, address: "Test Address" }
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Post");
  });
});