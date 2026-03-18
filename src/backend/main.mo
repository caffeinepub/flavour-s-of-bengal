import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    isHighlight : Bool;
    isVegan : Bool;
    isAvailable : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  let menuItems = Map.empty<Nat, MenuItem>();
  let categories = Map.empty<Text, ()>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextId = 1;

  // Prefilled data
  let prefilledMenuItems = [
    // Biryani
    (1, {
      id = 1;
      name = "Chicken Biryani";
      description = "Spiced rice with chicken";
      price = 180;
      category = "Biryani";
      isHighlight = true;
      isVegan = false;
      isAvailable = true;
    }),
    (2, {
      id = 2;
      name = "Mutton Biryani";
      description = "Spiced rice with mutton";
      price = 220;
      category = "Biryani";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    (3, {
      id = 3;
      name = "Veg Biryani";
      description = "Spiced rice with vegetables";
      price = 140;
      category = "Biryani";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    // Indian Breads
    (4, {
      id = 4;
      name = "Butter Naan";
      description = "Soft Indian bread";
      price = 30;
      category = "Indian Breads";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    (5, {
      id = 5;
      name = "Garlic Naan";
      description = "Naan with garlic flavor";
      price = 40;
      category = "Indian Breads";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    (6, {
      id = 6;
      name = "Tandoori Roti";
      description = "Whole wheat bread";
      price = 20;
      category = "Indian Breads";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    (7, {
      id = 7;
      name = "Paratha";
      description = "Layered Indian bread";
      price = 35;
      category = "Indian Breads";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    // Rice & Chinese
    (8, {
      id = 8;
      name = "Mixed Fried Rice";
      description = "Rice with mixed veggies";
      price = 130;
      category = "Rice & Chinese";
      isHighlight = true;
      isVegan = false;
      isAvailable = true;
    }),
    (9, {
      id = 9;
      name = "Chicken Fried Rice";
      description = "Fried rice with chicken";
      price = 160;
      category = "Rice & Chinese";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    (10, {
      id = 10;
      name = "Veg Noodles";
      description = "Noodles with vegetables";
      price = 110;
      category = "Rice & Chinese";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    (11, {
      id = 11;
      name = "Chicken Noodles";
      description = "Noodles with chicken";
      price = 150;
      category = "Rice & Chinese";
      isHighlight = false;
      isVegan = false;
      isAvailable = true;
    }),
    // Vegan Options
    (12, {
      id = 12;
      name = "Veg Biryani";
      description = "Spiced rice with vegetables";
      price = 140;
      category = "Vegan Options";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    (13, {
      id = 13;
      name = "Aloo Dum";
      description = "Potato curry";
      price = 90;
      category = "Vegan Options";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    (14, {
      id = 14;
      name = "Dal Makhani";
      description = "Lentil curry";
      price = 100;
      category = "Vegan Options";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    (15, {
      id = 15;
      name = "Paneer Butter Masala";
      description = "Paneer curry";
      price = 140;
      category = "Vegan Options";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
    (16, {
      id = 16;
      name = "Mixed Veg Curry";
      description = "Curry with mixed vegetables";
      price = 90;
      category = "Vegan Options";
      isHighlight = false;
      isVegan = true;
      isAvailable = true;
    }),
  ];

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func initialize() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can initialize");
    };

    for ((id, item) in prefilledMenuItems.values()) {
      menuItems.add(id, item);
      categories.add(item.category, ());
      nextId := id + 1;
    };
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public Menu API (no authorization required)
  public query ({ caller }) func getAllMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query ({ caller }) func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    menuItems.values().filter(func(item) { item.category == category }).toArray();
  };

  public query ({ caller }) func getCategories() : async [Text] {
    categories.keys().toArray();
  };

  public query ({ caller }) func getHighlightedItems() : async [MenuItem] {
    menuItems.values().filter(func(item) { item.isHighlight }).toArray();
  };

  // Admin-only Menu Management API
  public shared ({ caller }) func addMenuItem(
    name : Text,
    description : Text,
    price : Nat,
    category : Text,
    isHighlight : Bool,
    isVegan : Bool
  ) : async MenuItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add menu items");
    };

    let newItem : MenuItem = {
      id = nextId;
      name;
      description;
      price;
      category;
      isHighlight;
      isVegan;
      isAvailable = true;
    };

    menuItems.add(nextId, newItem);
    categories.add(category, ());
    nextId += 1;
    newItem;
  };

  public shared ({ caller }) func updateMenuItem(
    id : Nat,
    name : Text,
    description : Text,
    price : Nat,
    category : Text,
    isHighlight : Bool,
    isVegan : Bool,
    isAvailable : Bool
  ) : async MenuItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update menu items");
    };

    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?_) {
        let updatedItem : MenuItem = {
          id;
          name;
          description;
          price;
          category;
          isHighlight;
          isVegan;
          isAvailable;
        };
        menuItems.add(id, updatedItem);
        categories.add(category, ());
        updatedItem;
      };
    };
  };

  public shared ({ caller }) func deleteMenuItem(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete menu items");
    };

    switch (menuItems.get(id)) {
      case (null) { false };
      case (?_) {
        menuItems.remove(id);
        true;
      };
    };
  };

  public shared ({ caller }) func toggleAvailability(id : Nat) : async MenuItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can toggle availability");
    };

    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?item) {
        let updatedItem = {
          id = item.id;
          name = item.name;
          description = item.description;
          price = item.price;
          category = item.category;
          isHighlight = item.isHighlight;
          isVegan = item.isVegan;
          isAvailable = not item.isAvailable;
        };
        menuItems.add(id, updatedItem);
        updatedItem;
      };
    };
  };
};
