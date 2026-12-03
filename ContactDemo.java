// Run: java ContactDemo
public class ContactDemo {

    public static void main(String[] args) {
        ContactList list = new ContactList();
        list.add(new Hotline("Philippine National Police (PNP)", "Police", "117"));
        list.add(new AgencyOffice("NDRRMC", "Disaster", "(02) 8911-5061 to 65", "Camp Aguinaldo, QC"));
        list.add(new Hotline("Bureau of Fire Protection (BFP)", "Fire", "(02) 8426-0219"));
        list.add(new Hotline("Philippine Red Cross", "Medical", "143"));
        list.add(new Hotline("MMDA", "Traffic", "136"));
        list.add(new AgencyOffice("DSWD", "Social Services", "(02) 8931-8101 to 07", "Batasan Pambansa, QC"));
        list.add(new Hotline("PAGASA", "Weather", "(02) 8284-0800"));
        list.add(new Hotline("PHIVOLCS", "Earthquake", "(02) 8426-1468 to 79"));

        System.out.println("Total contacts: " + list.size());
        EmergencyContact[] contacts = list.toArray();

        System.out.println("\n--- Original Order ---");
        printAll(contacts);

        insertionSort(contacts);
        System.out.println("\n--- Alphabetical Order ---");
        printAll(contacts);

        System.out.println("\n--- Binary Search ---");
        search(contacts, "MMDA");
        search(contacts, "PAGASA");
        search(contacts, "Philippine Coast Guard");
    }

    static void insertionSort(EmergencyContact[] arr) {
        for (int i = 1; i < arr.length; i++) {
            EmergencyContact key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j].name.compareToIgnoreCase(key.name) > 0) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    static int binarySearch(EmergencyContact[] arr, String name) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            int cmp = arr[mid].name.compareToIgnoreCase(name);
            if (cmp == 0) return mid;
            if (cmp < 0) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    static void printAll(EmergencyContact[] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.println("[" + (i + 1) + "] " + arr[i]);
        }
    }

    static void search(EmergencyContact[] arr, String name) {
        int idx = binarySearch(arr, name);
        if (idx == -1) {
            System.out.println("Not found: " + name);
        } else {
            System.out.println("Found at index " + idx + ": " + arr[idx]);
        }
    }
}

abstract class EmergencyContact {
    String name;
    String category;

    EmergencyContact(String name, String category) {
        this.name = name;
        this.category = category;
    }

    abstract String getNumber();

    public String toString() {
        return name + " | " + getNumber() + " | " + category;
    }
}

class Hotline extends EmergencyContact {
    String number;

    Hotline(String name, String category, String number) {
        super(name, category);
        this.number = number;
    }

    String getNumber() {
        return number;
    }
}

class AgencyOffice extends EmergencyContact {
    String trunkline;
    String address;

    AgencyOffice(String name, String category, String trunkline, String address) {
        super(name, category);
        this.trunkline = trunkline;
        this.address = address;
    }

    String getNumber() {
        return trunkline;
    }

    public String toString() {
        return super.toString() + " | " + address;
    }
}

class ContactList {
    private class Node {
        EmergencyContact data;
        Node next;
        Node(EmergencyContact data) { this.data = data; }
    }

    private Node head;
    private int count;

    void add(EmergencyContact contact) {
        Node newNode = new Node(contact);
        if (head == null) {
            head = newNode;
        } else {
            Node curr = head;
            while (curr.next != null) curr = curr.next;
            curr.next = newNode;
        }
        count++;
    }

    int size() {
        return count;
    }

    EmergencyContact[] toArray() {
        EmergencyContact[] arr = new EmergencyContact[count];
        Node curr = head;
        for (int i = 0; i < count; i++) {
            arr[i] = curr.data;
            curr = curr.next;
        }
        return arr;
    }
}
