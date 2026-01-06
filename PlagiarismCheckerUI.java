import javax.swing.*;
import javax.swing.border.LineBorder;
import javax.swing.table.DefaultTableCellRenderer;
import javax.swing.table.DefaultTableModel;
import javax.swing.table.JTableHeader;
import java.awt.*;
import java.io.*;
import java.util.HashMap;
import java.util.Map;

public class PlagiarismCheckerUI {

    public static void main(String[] args) {

        JFrame frame = new JFrame("Plagiarism Checker");
        frame.setSize(900, 600);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new BorderLayout());
        frame.setLocationRelativeTo(null); // Center window

        // ---------------- Title ----------------
        JLabel titleLabel = new JLabel("Welcome to Plagiarism Checker", JLabel.CENTER);
        titleLabel.setFont(new Font("Arial", Font.BOLD, 18));
        titleLabel.setOpaque(true);
        titleLabel.setBackground(new Color(50, 120, 220));
        titleLabel.setForeground(Color.WHITE);
        frame.add(titleLabel, BorderLayout.NORTH);

        // ---------------- Text Area Section ----------------
        JPanel textPanel = new JPanel(new BorderLayout());
        textPanel.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        JPanel textContainer = new JPanel(new BorderLayout());
        textContainer.setBorder(new LineBorder(Color.BLACK, 2));

        JTextArea textArea = new JTextArea(5, 40);
        textArea.setFont(new Font("Arial", Font.PLAIN, 14));

        textContainer.add(new JScrollPane(textArea), BorderLayout.CENTER);

        JPanel buttonPanel = new JPanel();
        JButton enterTextButton = new JButton("Enter Text");
        JButton uploadFileButton = new JButton("Upload File");
        JButton checkPlagiarismButton = new JButton("Check Plagiarism");

        buttonPanel.add(enterTextButton);
        buttonPanel.add(uploadFileButton);
        buttonPanel.add(checkPlagiarismButton);

        textPanel.add(textContainer, BorderLayout.CENTER);
        textPanel.add(buttonPanel, BorderLayout.SOUTH);

        frame.add(textPanel, BorderLayout.CENTER);

        // ---------------- Table Section ----------------
        String[] columns = {"Matched Text", "Link", "Plagiarism %"};
        DefaultTableModel model = new DefaultTableModel(columns, 0);

        JTable table = new JTable(model);
        table.setFont(new Font("Arial", Font.BOLD, 14));
        table.setForeground(Color.BLACK);
        table.setBackground(new Color(245, 245, 245));
        table.setRowHeight(28);

        JTableHeader header = table.getTableHeader();
        header.setFont(new Font("Arial", Font.BOLD, 14));
        header.setForeground(Color.BLUE);
        header.setBackground(Color.LIGHT_GRAY);

        DefaultTableCellRenderer centerRenderer = new DefaultTableCellRenderer();
        centerRenderer.setHorizontalAlignment(JLabel.CENTER);

        for (int i = 0; i < table.getColumnCount(); i++) {
            table.getColumnModel().getColumn(i).setCellRenderer(centerRenderer);
        }

        JScrollPane tableScrollPane = new JScrollPane(table);
        tableScrollPane.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        frame.add(tableScrollPane, BorderLayout.SOUTH);

        // ---------------- Database (Keyword + Link) ----------------
        Map<String, String> database = new HashMap<>();
        database.put("java programming", "https://www.java.com");
        database.put("python programming", "https://www.python.org");
        database.put("hello i am mahadevprasad dl i am from chamarajanagara", "https://projects.free.nf/Home.html?i=1");
        database.put("html css", "https://developer.mozilla.org/en-US/");
        database.put("data structures", "https://www.geeksforgeeks.org/data-structures/");

        // ---------------- Button Actions ----------------

        enterTextButton.addActionListener(e -> textArea.requestFocus());

        uploadFileButton.addActionListener(e -> {
            JFileChooser fileChooser = new JFileChooser();
            int option = fileChooser.showOpenDialog(frame);

            if (option == JFileChooser.APPROVE_OPTION) {
                File file = fileChooser.getSelectedFile();
                try (BufferedReader reader = new BufferedReader(new FileReader(file))) {

                    StringBuilder content = new StringBuilder();
                    String line;

                    while ((line = reader.readLine()) != null) {
                        content.append(line).append("\n");
                    }

                    textArea.setText(content.toString());

                } catch (IOException ex) {
                    JOptionPane.showMessageDialog(frame, "Error reading file.", "Error", JOptionPane.ERROR_MESSAGE);
                }
            }
        });

        checkPlagiarismButton.addActionListener(e -> {

            String enteredText = textArea.getText().trim().toLowerCase();

            if (enteredText.isEmpty()) {
                JOptionPane.showMessageDialog(frame, "Please enter text or upload a file!", "Warning", JOptionPane.WARNING_MESSAGE);
                return;
            }

            boolean foundMatch = false;

            for (String key : database.keySet()) {
                if (enteredText.contains(key)) {

                    String link = database.get(key);
                    String percentage = (int) (Math.random() * 50 + 10) + "%";

                    model.addRow(new Object[]{key, link, percentage});

                    foundMatch = true;
                }
            }

            if (!foundMatch) {
                JOptionPane.showMessageDialog(frame, "No plagiarism found.", "Result", JOptionPane.INFORMATION_MESSAGE);
            }

            textArea.setText("");
        });

        frame.setVisible(true);
    }
}
