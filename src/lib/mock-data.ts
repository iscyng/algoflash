import type { Problem, Profile, UserProgress } from "@/lib/supabase/types";

export const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    description_markdown: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    intuition_text: "Use a Hash Map to store each number's complement as you iterate. For each number, check if its complement exists in the map. This gives O(1) lookup instead of O(n) nested loops.",
    solution_code: {
      python: `def twoSum(nums: List[int], target: int) -> List[int]:
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement)!, i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(n)",
    tags: ["Array", "Hash Table"],
    example_input: "nums = [2,7,11,15], target = 9",
    example_output: "[0,1]",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Easy",
    description_markdown: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if open brackets are closed by the same type of brackets and in the correct order.",
    intuition_text: "Use a Stack to track opening brackets. When you see a closing bracket, pop from the stack and check if it matches. The stack should be empty at the end for a valid string.",
    solution_code: {
      python: `def isValid(s: str) -> bool:
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in pairs:
            if not stack or stack.pop() != pairs[char]:
                return False
        else:
            stack.append(char)
    return len(stack) == 0`,
      typescript: `function isValid(s: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
        ')': '(', '}': '{', ']': '['
    };
    for (const char of s) {
        if (char in pairs) {
            if (!stack.length || stack.pop() !== pairs[char]) {
                return false;
            }
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`,
      java: `public boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> pairs = Map.of(
        ')', '(', '}', '{', ']', '['
    );
    for (char c : s.toCharArray()) {
        if (pairs.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != pairs.get(c)) {
                return false;
            }
        } else {
            stack.push(c);
        }
    }
    return stack.isEmpty();
}`,
      cpp: `bool isValid(string s) {
    stack<char> st;
    unordered_map<char, char> pairs = {
        {')', '('}, {'}', '{'}, {']', '['}
    };
    for (char c : s) {
        if (pairs.count(c)) {
            if (st.empty() || st.top() != pairs[c]) return false;
            st.pop();
        } else {
            st.push(c);
        }
    }
    return st.empty();
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(n)",
    tags: ["String", "Stack"],
    example_input: 's = "()[]{}"',
    example_output: "true",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "Medium",
    description_markdown: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum. A subarray is a contiguous non-empty sequence of elements within an array.",
    intuition_text: "Use Kadane's Algorithm: maintain a running sum and reset it to current element if it becomes negative. Track the maximum sum seen so far. Key insight: a negative prefix sum can only hurt future subarrays.",
    solution_code: {
      python: `def maxSubArray(nums: List[int]) -> int:
    max_sum = nums[0]
    current_sum = nums[0]
    
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)
    
    return max_sum`,
      typescript: `function maxSubArray(nums: number[]): number {
    let maxSum = nums[0];
    let currentSum = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
      java: `public int maxSubArray(int[] nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
      cpp: `int maxSubArray(vector<int>& nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < nums.size(); i++) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(1)",
    tags: ["Array", "Dynamic Programming", "Divide and Conquer"],
    example_input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
    example_output: "6",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Merge Two Sorted Lists",
    slug: "merge-two-sorted-lists",
    difficulty: "Easy",
    description_markdown: "You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    intuition_text: "Use a dummy head node to simplify edge cases. Compare nodes from both lists and attach the smaller one to the result. Continue until one list is exhausted, then attach the remainder.",
    solution_code: {
      python: `def mergeTwoLists(list1: ListNode, list2: ListNode) -> ListNode:
    dummy = ListNode()
    curr = dummy
    
    while list1 and list2:
        if list1.val <= list2.val:
            curr.next = list1
            list1 = list1.next
        else:
            curr.next = list2
            list2 = list2.next
        curr = curr.next
    
    curr.next = list1 or list2
    return dummy.next`,
      typescript: `function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
    const dummy = new ListNode();
    let curr = dummy;
    
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }
    
    curr.next = list1 ?? list2;
    return dummy.next;
}`,
      java: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode();
    ListNode curr = dummy;
    
    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }
    
    curr.next = list1 != null ? list1 : list2;
    return dummy.next;
}`,
      cpp: `ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    ListNode dummy;
    ListNode* curr = &dummy;
    
    while (list1 && list2) {
        if (list1->val <= list2->val) {
            curr->next = list1;
            list1 = list1->next;
        } else {
            curr->next = list2;
            list2 = list2->next;
        }
        curr = curr->next;
    }
    
    curr->next = list1 ? list1 : list2;
    return dummy.next;
}`,
    },
    time_complexity: "O(n + m)",
    space_complexity: "O(1)",
    tags: ["Linked List", "Recursion"],
    example_input: "list1 = [1,2,4], list2 = [1,3,4]",
    example_output: "[1,1,2,3,4,4]",
    created_at: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "Easy",
    description_markdown: "You are given an array `prices` where `prices[i]` is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction.",
    intuition_text: "Track the minimum price seen so far as you iterate. At each step, calculate potential profit (current price - min price) and update max profit. Single pass solution.",
    solution_code: {
      python: `def maxProfit(prices: List[int]) -> int:
    min_price = float('inf')
    max_profit = 0
    
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    
    return max_profit`,
      typescript: `function maxProfit(prices: number[]): number {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (const price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    
    return maxProfit;
}`,
      java: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;
    
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    
    return maxProfit;
}`,
      cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX;
    int maxProfit = 0;
    
    for (int price : prices) {
        minPrice = min(minPrice, price);
        maxProfit = max(maxProfit, price - minPrice);
    }
    
    return maxProfit;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(1)",
    tags: ["Array", "Dynamic Programming"],
    example_input: "prices = [7,1,5,3,6,4]",
    example_output: "5",
    created_at: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    difficulty: "Medium",
    description_markdown: "Given a string `s`, find the length of the longest substring without repeating characters. A substring is a contiguous sequence of characters within the string.",
    intuition_text: "Use Sliding Window with a Set/Map to track characters in the current window. Expand right pointer to add characters. When duplicate found, shrink from left until duplicate is removed. Track max window size.",
    solution_code: {
      python: `def lengthOfLongestSubstring(s: str) -> int:
    char_set = set()
    left = 0
    max_len = 0
    
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        char_set.add(s[right])
        max_len = max(max_len, right - left + 1)
    
    return max_len`,
      typescript: `function lengthOfLongestSubstring(s: string): number {
    const charSet = new Set<string>();
    let left = 0;
    let maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        charSet.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}`,
      java: `public int lengthOfLongestSubstring(String s) {
    Set<Character> charSet = new HashSet<>();
    int left = 0, maxLen = 0;
    
    for (int right = 0; right < s.length(); right++) {
        while (charSet.contains(s.charAt(right))) {
            charSet.remove(s.charAt(left));
            left++;
        }
        charSet.add(s.charAt(right));
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    unordered_set<char> charSet;
    int left = 0, maxLen = 0;
    
    for (int right = 0; right < s.size(); right++) {
        while (charSet.count(s[right])) {
            charSet.erase(s[left]);
            left++;
        }
        charSet.insert(s[right]);
        maxLen = max(maxLen, right - left + 1);
    }
    
    return maxLen;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(min(n, m))",
    tags: ["Hash Table", "String", "Sliding Window"],
    example_input: 's = "abcabcbb"',
    example_output: "3",
    created_at: new Date().toISOString(),
  },
  {
    id: "7",
    title: "Binary Tree Level Order Traversal",
    slug: "binary-tree-level-order-traversal",
    difficulty: "Medium",
    description_markdown: "Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).",
    intuition_text: "Use BFS with a Queue. Process all nodes at current level before moving to next level. Track level size at start of each iteration to know when to create a new level array.",
    solution_code: {
      python: `def levelOrder(root: TreeNode) -> List[List[int]]:
    if not root:
        return []
    
    result = []
    queue = deque([root])
    
    while queue:
        level = []
        level_size = len(queue)
        
        for _ in range(level_size):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        
        result.append(level)
    
    return result`,
      typescript: `function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return [];
    
    const result: number[][] = [];
    const queue: TreeNode[] = [root];
    
    while (queue.length) {
        const level: number[] = [];
        const levelSize = queue.length;
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift()!;
            level.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(level);
    }
    
    return result;
}`,
      java: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        List<Integer> level = new ArrayList<>();
        int levelSize = queue.size();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        result.add(level);
    }
    
    return result;
}`,
      cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> result;
    if (!root) return result;
    
    queue<TreeNode*> q;
    q.push(root);
    
    while (!q.empty()) {
        vector<int> level;
        int levelSize = q.size();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode* node = q.front();
            q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        
        result.push_back(level);
    }
    
    return result;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(n)",
    tags: ["Tree", "BFS", "Binary Tree"],
    example_input: "root = [3,9,20,null,null,15,7]",
    example_output: "[[3],[9,20],[15,7]]",
    created_at: new Date().toISOString(),
  },
  {
    id: "8",
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "Easy",
    description_markdown: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    intuition_text: "Classic Dynamic Programming / Fibonacci problem. Ways to reach step n = ways to reach (n-1) + ways to reach (n-2). Base cases: 1 way for step 1, 2 ways for step 2. Can optimize to O(1) space.",
    solution_code: {
      python: `def climbStairs(n: int) -> int:
    if n <= 2:
        return n
    
    prev, curr = 1, 2
    for _ in range(3, n + 1):
        prev, curr = curr, prev + curr
    
    return curr`,
      typescript: `function climbStairs(n: number): number {
    if (n <= 2) return n;
    
    let prev = 1, curr = 2;
    for (let i = 3; i <= n; i++) {
        [prev, curr] = [curr, prev + curr];
    }
    
    return curr;
}`,
      java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    
    int prev = 1, curr = 2;
    for (int i = 3; i <= n; i++) {
        int temp = curr;
        curr = prev + curr;
        prev = temp;
    }
    
    return curr;
}`,
      cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    
    int prev = 1, curr = 2;
    for (int i = 3; i <= n; i++) {
        int temp = curr;
        curr = prev + curr;
        prev = temp;
    }
    
    return curr;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(1)",
    tags: ["Math", "Dynamic Programming", "Memoization"],
    example_input: "n = 3",
    example_output: "3",
    created_at: new Date().toISOString(),
  },
  {
    id: "9",
    title: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "Medium",
    description_markdown: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container that holds the most water.",
    intuition_text: "Use Two Pointers starting at both ends. Calculate area using min height × width. Move the pointer pointing to the shorter line inward (since moving the taller one can only decrease or maintain the area). Track max area.",
    solution_code: {
      python: `def maxArea(height: List[int]) -> int:
    left, right = 0, len(height) - 1
    max_area = 0
    
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        max_area = max(max_area, width * h)
        
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    
    return max_area`,
      typescript: `function maxArea(height: number[]): number {
    let left = 0, right = height.length - 1;
    let maxArea = 0;
    
    while (left < right) {
        const width = right - left;
        const h = Math.min(height[left], height[right]);
        maxArea = Math.max(maxArea, width * h);
        
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
      java: `public int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxArea = 0;
    
    while (left < right) {
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        maxArea = Math.max(maxArea, width * h);
        
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
      cpp: `int maxArea(vector<int>& height) {
    int left = 0, right = height.size() - 1;
    int maxArea = 0;
    
    while (left < right) {
        int width = right - left;
        int h = min(height[left], height[right]);
        maxArea = max(maxArea, width * h);
        
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
    },
    time_complexity: "O(n)",
    space_complexity: "O(1)",
    tags: ["Array", "Two Pointers", "Greedy"],
    example_input: "height = [1,8,6,2,5,4,8,3,7]",
    example_output: "49",
    created_at: new Date().toISOString(),
  },
  {
    id: "10",
    title: "LRU Cache",
    slug: "lru-cache",
    difficulty: "Hard",
    description_markdown: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class with get(key) returning the value or -1, and put(key, value) that updates or inserts. When capacity is reached, evict the least recently used key.",
    intuition_text: "Use Hash Map + Doubly Linked List. Map gives O(1) lookup. DLL allows O(1) insertion/removal at both ends. Most recent goes to head, LRU at tail. On access, move node to head. On eviction, remove from tail.",
    solution_code: {
      python: `class LRUCache:
    def __init__(self, capacity: int):
        self.cache = OrderedDict()
        self.capacity = capacity
    
    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
      typescript: `class LRUCache {
    private capacity: number;
    private cache: Map<number, number>;
    
    constructor(capacity: number) {
        this.capacity = capacity;
        this.cache = new Map();
    }
    
    get(key: number): number {
        if (!this.cache.has(key)) return -1;
        const value = this.cache.get(key)!;
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    
    put(key: number, value: number): void {
        this.cache.delete(key);
        this.cache.set(key, value);
        if (this.cache.size > this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
    }
}`,
      java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private int capacity;
    
    public LRUCache(int capacity) {
        super(capacity, 0.75f, true);
        this.capacity = capacity;
    }
    
    public int get(int key) {
        return super.getOrDefault(key, -1);
    }
    
    public void put(int key, int value) {
        super.put(key, value);
    }
    
    @Override
    protected boolean removeEldestEntry(Map.Entry eldest) {
        return size() > capacity;
    }
}`,
      cpp: `class LRUCache {
    int capacity;
    list<pair<int, int>> cache;
    unordered_map<int, list<pair<int, int>>::iterator> map;
    
public:
    LRUCache(int cap) : capacity(cap) {}
    
    int get(int key) {
        if (!map.count(key)) return -1;
        cache.splice(cache.begin(), cache, map[key]);
        return map[key]->second;
    }
    
    void put(int key, int value) {
        if (map.count(key)) {
            cache.erase(map[key]);
        }
        cache.push_front({key, value});
        map[key] = cache.begin();
        if (cache.size() > capacity) {
            map.erase(cache.back().first);
            cache.pop_back();
        }
    }
};`,
    },
    time_complexity: "O(1)",
    space_complexity: "O(capacity)",
    tags: ["Hash Table", "Linked List", "Design", "Doubly-Linked List"],
    example_input: "LRUCache(2), put(1,1), put(2,2), get(1)",
    example_output: "1",
    created_at: new Date().toISOString(),
  },
];

export const mockProfile: Profile = {
  id: "user-1",
  username: "leetcode_master",
  avatar_url: null,
  preferred_language: "python",
  streak_count: 7,
  last_active: new Date().toISOString(),
  created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
};

export const mockUserProgress: UserProgress[] = [
  {
    id: "progress-1",
    user_id: "user-1",
    problem_id: "1",
    status: "Review",
    easiness_factor: 2.6,
    interval: 7,
    next_review_date: new Date().toISOString(),
    repetitions: 3,
    last_reviewed: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "progress-2",
    user_id: "user-1",
    problem_id: "2",
    status: "Learning",
    easiness_factor: 2.3,
    interval: 1,
    next_review_date: new Date().toISOString(),
    repetitions: 1,
    last_reviewed: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: "progress-3",
    user_id: "user-1",
    problem_id: "3",
    status: "Review",
    easiness_factor: 2.5,
    interval: 14,
    next_review_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    repetitions: 4,
    last_reviewed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
  },
];

// Get problems due for review today
export function getProblemsForReview(): Problem[] {
  const now = new Date();
  const dueProgressIds = mockUserProgress
    .filter((p) => new Date(p.next_review_date) <= now)
    .map((p) => p.problem_id);

  // Return due problems + some new ones
  const dueProblems = mockProblems.filter((p) => dueProgressIds.includes(p.id));
  const newProblems = mockProblems
    .filter((p) => !mockUserProgress.find((up) => up.problem_id === p.id))
    .slice(0, 3);

  return [...dueProblems, ...newProblems];
}

