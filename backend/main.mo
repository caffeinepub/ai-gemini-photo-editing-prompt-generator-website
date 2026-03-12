import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Persistent storage for user prompts
  let userPrompts = Map.empty<Principal, List.List<Prompt>>();

  // Persistent storage for user profiles
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Define persistent Prompt type
  type Prompt = {
    title : Text;
    content : Text;
    timestamp : Nat64;
  };

  // Define UserProfile type
  public type UserProfile = {
    name : Text;
  };

  // User Profile Management Functions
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

  // Prompt Management Functions
  public shared ({ caller }) func savePrompt(title : Text, content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save prompts");
    };

    let newPrompt : Prompt = {
      title;
      content;
      timestamp = 0;
    };

    let promptList = switch (userPrompts.get(caller)) {
      case (null) {
        let newList = List.empty<Prompt>();
        newList.add(newPrompt);
        newList;
      };
      case (?existingList) {
        existingList.add(newPrompt);
        existingList;
      };
    };

    userPrompts.add(caller, promptList);
  };

  public query ({ caller }) func listPrompts() : async [Prompt] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list prompts");
    };

    switch (userPrompts.get(caller)) {
      case (null) { [] };
      case (?promptList) { promptList.values().toArray() };
    };
  };

  public query ({ caller }) func getPrompt(index : Nat) : async Prompt {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get prompts");
    };

    switch (userPrompts.get(caller)) {
      case (null) {
        Runtime.trap("Prompt not found");
      };
      case (?promptList) {
        if (index >= promptList.size()) {
          Runtime.trap("Prompt not found");
        };
        promptList.at(index);
      };
    };
  };

  public shared ({ caller }) func deletePrompt(index : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete prompts");
    };

    switch (userPrompts.get(caller)) {
      case (null) {
        Runtime.trap("Prompt not found");
      };
      case (?promptList) {
        if (index >= promptList.size()) {
          Runtime.trap("Prompt not found");
        };
        let filteredList = List.empty<Prompt>();
        var currentIndex = 0;
        promptList.values().forEach(
          func(prompt) {
            if (currentIndex != index) {
              filteredList.add(prompt);
            };
            currentIndex += 1;
          }
        );
        userPrompts.add(caller, filteredList);
      };
    };
  };
};
