import { User } from "./interfaces";

const name = document.getElementById("name")!;
const userName = document.getElementById("userName") as HTMLAnchorElement;
const created_at = document.getElementById("created_at")!;
const avatar = document.getElementById("avatar") as HTMLImageElement;
const bio = document.getElementById("bio")!;
const public_repos = document.getElementById("public_repos")!;
const followers = document.getElementById("followers")!;
const following = document.getElementById("following")!;
const location = document.getElementById("location")!;
const locationIcon = document.getElementById("locationIcon")!;
const twitter_username = document.getElementById("twitter_username")!;
const company = document.getElementById("company")!;
const twitter = document.getElementById("twitter")!;
const building = document.getElementById("building")!;

export const updateMainUI = (user: User) => {
  avatar.src = user.avatar_url;
  name.textContent = user.name;
  userName.textContent = "@" + user.login;
  userName.href = "https://github.com/" + user.login;
  bio.textContent = user.bio;
  created_at.textContent = user.created_at;
  public_repos.textContent = user.public_repos;
  followers.textContent = user.followers;
  following.textContent = user.following;
  if (user.location) {
    location.textContent = user.location;
  } else {
    location.textContent = "Not Available";
    location.style.color = "gray";
    locationIcon.style.color = "gray";
  }
  if (user.company) {
    company.textContent = user.company;
  } else {
    company.textContent = "Not Available";
    company.style.color = "gray";
    building.style.color = "gray";
  }
  if (user.twitter_username) {
    twitter_username.textContent = user.twitter_username;
  } else {
    twitter_username.textContent = "Not Available";
    twitter_username.style.color = "gray";
    twitter.style.color = "gray";
  }
};
