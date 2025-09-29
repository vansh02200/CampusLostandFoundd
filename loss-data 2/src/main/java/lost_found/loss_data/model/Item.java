package lost_found.loss_data.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.NotNull;

@Entity
@Getter
@Setter
@Table(name = "items") // Explicitly define the table name
public class Item {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Name cannot be null")
    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private String dateTime; // ISO string

    @Column(nullable = false)
    private String location;

    @NotNull(message = "Status cannot be null")
    @Column(nullable = false)
    private String status; // e.g., "Lost" or "Found"

    @Column(nullable = false)
    private String contact;

    private String imageUrl; // Store image path or URL
}
