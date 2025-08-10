// const users = [
//   {
//     name: "player1",
//     balance: 200,
//   },
//   {
//     name: "player2",
//     balance: 480,
//   },
//   {
//     name: "player3",
//     balance: 800,
//   },
// ];

// const calculateTotalBalance = (users) => {
//   const total = users.reduce((acc, object) => (acc += object.balance), 0);
//   return total;
// };

// console.log(calculateTotalBalance(users));

// task 2

// const pupilsWithFriends = [
//     {
//         name: 'caroline',
//         age: 19,
//         friends: ['emily watson', 'stewe', 'Briana Decker']
//     },
//     {
//         name: 'segiy',
//         age: 15,
//         friends: ['emily watson', 'stewe', 'Goldie Gentry']
//     },
//     {
//         name: 'jeff',
//         age: 17,
//         friends: ['emily watson', 'stewe']
//     }
// ]

// const getUsersWithFriend = (users, friendName) => users.reduce((friends, user) => {
//     if (user.friends.includes(friendName)) {
//         friends.push(user.name)
//     }
//     return friends
// }, [])

// // const getUsersWithFriend = (users, friendName) => users.filter(user => user.friends.includes(friendName)).map(user => user.name);
//     console.log(getUsersWithFriend(pupilsWithFriends, 'Briana Decker')); // [ 'Sharlene Bush', 'Sheree Anthony' ]
//     console.log(getUsersWithFriend(pupilsWithFriends, 'Goldie Gentry')); // [ 'Elma Head', 'Sheree Anthony' ]

// const users = [
//   {
//     name: "stefan",
//     age: 10,
//     friends: ["friend1", "friend2", "friend3", "friend4"],
//   },
//   { name: "karl", age: 90, friends: ["friend5", "friend6", "friend7"] },
//   {
//     name: "qweerty",
//     age: 17,
//     friends: ["friend8", "friend9"],
//   },
// ];

// const getNamesSortedByFriendsCount = (users) => users.reduce((lenOffriends, user) => {
//     lenOffriends = user.friends.length;
//     return lenOffriends
//   }, 0)

// console.log(getNamesSortedByFriendsCount(users));
// [ 'Moore Hensley', 'Sharlene Bush', 'Elma Head', 'Carey Barr', 'Blackburn Dotson', 'Sheree Anthony', 'Ross Vazquez' ]



// task4


// const users = [
//     {
//         name: 'jhon',
//         skills: ['singing', 'dancing', 'speach']
//     },
//     {
//         name: 'robert',
//         skills: ['skiing', 'painting', 'studyiing']
//     },
//     {
//         name: 'rhon',
//         skills: ['sporting', 'working', 'smthelse']
//     },

// ]


// const getSortedUniqueSkills = users => users.reduce((skillArray, user) => {
//     skillArray.push(...user.skills)
//     return skillArray
//   }, [])

// console.log(getSortedUniqueSkills(users));
// [ 'adipisicing', 'amet', 'anim', 'commodo', 'culpa', 'elit', 'ex', 'ipsum', 'irure', 'laborum', 'lorem', 'mollit', 'non', 'nostrud', 'nulla', 'proident', 'tempor', 'velit', 'veniam' ]